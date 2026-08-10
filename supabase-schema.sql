-- Initial Supabase PostgreSQL database schema specifically for the e-commerce cart and guest sessions.

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table for storing products
CREATE TABLE public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    sku TEXT UNIQUE,
    inventory_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table for managing guest/anonymous sessions and authenticated user mapping
CREATE TABLE public.cart_sessions (
    session_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(), -- The guest session ID (cookie/localstorage)
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL, -- Nullable, maps to authenticated user if logged in
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'merged', 'abandoned', 'converted')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table for storing cart items tied to a session
CREATE TABLE public.cart_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES public.cart_sessions(session_id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(session_id, product_id) -- Prevent duplicate product entries per session, use quantity instead
);

-- Table for user wishlists
CREATE TABLE public.wishlists (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE, -- Requires authentication
    name TEXT DEFAULT 'My Wishlist',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table for wishlist items
CREATE TABLE public.wishlist_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    wishlist_id UUID NOT NULL REFERENCES public.wishlists(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(wishlist_id, product_id)
);

-- Function to handle merging a guest session cart into an authenticated user's cart
CREATE OR REPLACE FUNCTION merge_guest_cart(p_guest_session_id UUID, p_user_id UUID)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_target_session_id UUID;
BEGIN
    -- 1. Find if the user already has an active cart session
    SELECT session_id INTO v_target_session_id
    FROM public.cart_sessions
    WHERE user_id = p_user_id AND status = 'active'
    LIMIT 1;

    -- 2. If the user doesn't have an active session, just assign the guest session to the user
    IF v_target_session_id IS NULL THEN
        UPDATE public.cart_sessions
        SET user_id = p_user_id, updated_at = NOW()
        WHERE session_id = p_guest_session_id;
        
        RETURN p_guest_session_id;
    END IF;

    -- 3. If the user does have an active session, merge items from guest into the user's session
    -- Upsert items: if product already exists in user's cart, add quantities
    INSERT INTO public.cart_items (session_id, product_id, quantity)
    SELECT v_target_session_id, product_id, quantity
    FROM public.cart_items
    WHERE session_id = p_guest_session_id
    ON CONFLICT (session_id, product_id) 
    DO UPDATE SET quantity = public.cart_items.quantity + EXCLUDED.quantity, updated_at = NOW();

    -- 4. Mark the guest session as merged
    UPDATE public.cart_sessions
    SET status = 'merged', updated_at = NOW()
    WHERE session_id = p_guest_session_id;

    RETURN v_target_session_id;
END;
$$;

-- RLS (Row Level Security) Policies
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist_items ENABLE ROW LEVEL SECURITY;

-- Product Policies (Everyone can read)
CREATE POLICY "Products are viewable by everyone" ON public.products FOR SELECT USING (true);

-- Cart Session Policies
CREATE POLICY "Users can view their own cart sessions" ON public.cart_sessions 
    FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL); -- We rely on application logic to enforce session_id ownership for guests

CREATE POLICY "Users can create cart sessions" ON public.cart_sessions 
    FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update their own cart sessions" ON public.cart_sessions 
    FOR UPDATE USING (auth.uid() = user_id OR user_id IS NULL);

-- Cart Items Policies
CREATE POLICY "Users can manage items in their sessions" ON public.cart_items
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.cart_sessions 
            WHERE session_id = public.cart_items.session_id 
            AND (auth.uid() = user_id OR user_id IS NULL)
        )
    );

-- Wishlist Policies
CREATE POLICY "Users can manage their own wishlists" ON public.wishlists
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage items in their wishlists" ON public.wishlist_items
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.wishlists 
            WHERE id = public.wishlist_items.wishlist_id 
            AND auth.uid() = user_id
        )
    );

-- Table for Study Materials (VU courses, Drive links)
CREATE TABLE public.study_materials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    course_code TEXT NOT NULL,
    title TEXT NOT NULL,
    file_id TEXT NOT NULL, -- Google Drive ID or direct cloud URL
    file_type TEXT DEFAULT 'pdf',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table for Quiz Questions (MCQs)
CREATE TABLE public.quiz_questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    quiz_id TEXT NOT NULL, -- Logical grouping or reference to a quiz
    question_text TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT NOT NULL,
    option_d TEXT NOT NULL,
    correct_answer TEXT NOT NULL CHECK (correct_answer IN ('A', 'B', 'C', 'D')),
    explanation TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table for PDF Highlights
CREATE TABLE public.pdf_highlights (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    material_id UUID NOT NULL REFERENCES public.study_materials(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE, -- Allow null for demo/guest purposes if needed
    page_number INT NOT NULL,
    x_coord DECIMAL NOT NULL,
    y_coord DECIMAL NOT NULL,
    width DECIMAL NOT NULL,
    height DECIMAL NOT NULL,
    content TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS (Row Level Security) Policies
ALTER TABLE public.study_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pdf_highlights ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Study materials are viewable by everyone" ON public.study_materials FOR SELECT USING (true);
CREATE POLICY "Quiz questions are viewable by everyone" ON public.quiz_questions FOR SELECT USING (true);
CREATE POLICY "Users can manage their own highlights" ON public.pdf_highlights FOR ALL USING (auth.uid() = user_id OR user_id IS NULL);

-- Table for Quiz Attempts
CREATE TABLE public.quiz_attempts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE, -- Allow null for demo/guest purposes if needed
    quiz_id TEXT NOT NULL,
    score INT NOT NULL,
    total_questions INT NOT NULL,
    completed_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own attempts" ON public.quiz_attempts FOR ALL USING (auth.uid() = user_id OR user_id IS NULL);
