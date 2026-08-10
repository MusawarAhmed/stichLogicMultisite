import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vtramlsozmehimgqzvva.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_KPMrUxWYnPk9ONHio3i-0g_nlRlY5RQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
