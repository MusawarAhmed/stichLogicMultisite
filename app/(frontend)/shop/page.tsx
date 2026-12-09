'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { 
  Search, SlidersHorizontal, Grid3X3, LayoutGrid, Heart, Eye, ShoppingBag, 
  Star, Check, Sparkles, RefreshCw, X, ArrowUpDown, ShieldCheck, Zap
} from 'lucide-react';
import { dbGetProducts, dbAddToCart, dbGetWishlist, dbToggleWishlist, Product } from '@/lib/db';
import { notify } from '@/components/UIFeedback';
import QuickViewModal from '@/components/QuickViewModal';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [products, setProducts] = useState<Product[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters & Sorting
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceMax, setPriceMax] = useState<number>(3000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'name'>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');

  // Quick View Modal
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [addingId, setAddingId] = useState<string | null>(null);

  // Load Products & Wishlist
  const loadData = async () => {
    setLoading(true);
    const [pData, wData] = await Promise.all([dbGetProducts(), dbGetWishlist()]);
    setProducts(pData);
    setWishlist(wData);
    setLoading(false);
  };

  useEffect(() => {
    loadData();

    const handleProductsUpdated = () => loadData();
    window.addEventListener('stitch_products_updated', handleProductsUpdated);
    return () => window.removeEventListener('stitch_products_updated', handleProductsUpdated);
  }, []);

  // Update selectedCategory if query param changes
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
  }, [searchParams]);

  // Categories with count calculation
  const categoriesWithCounts = useMemo(() => {
    const counts: Record<string, number> = { All: products.length };
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  // Filtering & Sorting
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          (p.tagline && p.tagline.toLowerCase().includes(search.toLowerCase())) ||
          (p.description && p.description.toLowerCase().includes(search.toLowerCase())) ||
          (p.sku && p.sku.toLowerCase().includes(search.toLowerCase()));

        const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesPrice = p.price <= priceMax;
        const matchesStock = !inStockOnly || p.stock > 0;
        const matchesRating = !minRating || (p.rating || 5) >= minRating;

        return matchesSearch && matchesCat && matchesPrice && matchesStock && matchesRating;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return (b.rating || 5) - (a.rating || 5);
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        // Featured default
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, search, selectedCategory, priceMax, inStockOnly, minRating, sortBy]);

  const handleAddToCart = async (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAddingId(product.id);
    await dbAddToCart(product, 1);
    notify(`Added "${product.name}" to your cart!`, 'success');
    setTimeout(() => setAddingId(null), 1000);
  };

  const handleToggleWishlist = async (productId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = await dbToggleWishlist(productId);
    setWishlist(updated);
    notify(
      updated.includes(productId) ? 'Saved to wishlist!' : 'Removed from wishlist',
      'info'
    );
  };

  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setPriceMax(3000);
    setInStockOnly(false);
    setMinRating(0);
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* SHOP HERO BANNER */}
      <section className="relative border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#141414] py-12 md:py-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#263EF6_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#263EF6]/10 text-[#263EF6] text-xs font-semibold mb-3 border border-[#263EF6]/20">
                <Sparkles className="w-3.5 h-3.5" />
                Stitch Logic Hardware &amp; Modular Store
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
                Architected For <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#263EF6] to-[#00FFA0]">Performance</span>
              </h1>
              <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 mt-2 max-w-xl">
                Explore enterprise-grade quantum processors, cognitive neural interfaces, planar audio systems, and high-frequency peripherals.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs  text-zinc-400">
                {products.length} Products Available
              </span>
              <button
                onClick={loadData}
                className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors text-zinc-600 dark:text-zinc-300"
                title="Refresh products"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CATALOG WORKSPACE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* SIDEBAR FILTERS */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-[#141414] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-xs sticky top-24 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
                <span className="text-xs  font-bold uppercase tracking-wider flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#263EF6]" /> Filters
                </span>
                {(search || selectedCategory !== 'All' || inStockOnly || minRating > 0 || priceMax < 3000) && (
                  <button
                    onClick={handleResetFilters}
                    className="text-[11px]  text-[#263EF6] hover:underline"
                  >
                    Reset all
                  </button>
                )}
              </div>

              {/* SEARCH */}
              <div>
                <label className="block text-xs  text-zinc-400 mb-2 uppercase">Search Catalog</label>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search chip, gear, SKU..."
                    className="w-full pl-9 pr-8 py-2 bg-zinc-50 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800 rounded-xl text-xs focus:outline-none focus:border-[#263EF6]"
                  />
                  {search && (
                    <button
                      onClick={() => setSearch('')}
                      className="absolute right-2.5 top-2.5 text-zinc-400 hover:text-zinc-600"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* CATEGORIES */}
              <div>
                <label className="block text-xs  text-zinc-400 mb-2 uppercase">Category</label>
                <div className="flex flex-col gap-1">
                  {Object.entries(categoriesWithCounts).map(([cat, count]) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors text-left ${
                        selectedCategory === cat
                          ? 'bg-[#263EF6] text-white font-bold shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                      }`}
                    >
                      <span>{cat}</span>
                      <span className={`text-[10px]  px-1.5 py-0.5 rounded ${
                        selectedCategory === cat ? 'bg-black/15 text-black' : 'bg-zinc-200/60 dark:bg-zinc-800 text-zinc-500'
                      }`}>
                        {count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* PRICE SLIDER */}
              <div>
                <div className="flex justify-between items-center text-xs  mb-2">
                  <span className="text-zinc-400 uppercase">Max Price</span>
                  <span className="font-bold text-[#263EF6]">${priceMax}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="50"
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-[#263EF6] cursor-pointer"
                />
                <div className="flex justify-between text-[10px]  text-zinc-400 mt-1">
                  <span>$100</span>
                  <span>$3,000</span>
                </div>
              </div>

              {/* STOCK TOGGLE */}
              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800">
                <label className="flex items-center gap-2.5 text-xs text-zinc-700 dark:text-zinc-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="rounded border-zinc-300 text-[#263EF6] focus:ring-[#263EF6] accent-[#263EF6]"
                  />
                  <span>In Stock items only</span>
                </label>
              </div>

              {/* RATING FILTER */}
              <div>
                <label className="block text-xs  text-zinc-400 mb-2 uppercase">Minimum Rating</label>
                <div className="flex gap-1.5">
                  {[0, 4, 4.5, 4.8].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setMinRating(rate)}
                      className={`flex-1 py-1.5 rounded-lg text-xs  flex items-center justify-center gap-1 border transition-colors ${
                        minRating === rate
                          ? 'border-[#263EF6] bg-[#263EF6]/10 text-[#263EF6] font-bold'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-zinc-300'
                      }`}
                    >
                      {rate === 0 ? 'All' : `${rate}★`}
                    </button>
                  ))}
                </div>
              </div>

              {/* TRUST BADGE */}
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-500 space-y-1.5">
                <div className="flex items-center gap-1.5 font-semibold text-zinc-800 dark:text-zinc-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Stitch Certified Hardware</span>
                </div>
                <p className="text-[10px]">All devices undergo 72-hour thermal stress tests &amp; zero-latency certification.</p>
              </div>
            </div>
          </aside>

          {/* PRODUCT GRID & CONTROLS */}
          <main className="lg:col-span-3 space-y-6">
            {/* TOOLBAR */}
            <div className="bg-white dark:bg-[#141414] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-zinc-500">
                  Showing <span className="font-bold text-zinc-900 dark:text-white">{filteredProducts.length}</span> results
                </span>
                {selectedCategory !== 'All' && (
                  <span className="text-xs  px-2 py-0.5 rounded-full bg-[#263EF6]/10 text-[#263EF6] border border-[#263EF6]/30">
                    Category: {selectedCategory}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                {/* SORT DROPDOWN */}
                <div className="flex items-center gap-1.5 text-xs">
                  <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400" />
                  <select
                    value={sortBy}
                    onChange={(e: any) => setSortBy(e.target.value)}
                    className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-[#263EF6]"
                  >
                    <option value="featured">Featured First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="name">Name (A-Z)</option>
                  </select>
                </div>

                {/* VIEW MODE TOGGLE */}
                <div className="hidden sm:flex items-center border border-zinc-200 dark:border-zinc-800 rounded-xl p-0.5 bg-zinc-50 dark:bg-zinc-900">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-lg transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs'
                        : 'text-zinc-400 hover:text-zinc-600'
                    }`}
                    title="Grid view"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('compact')}
                    className={`p-1.5 rounded-lg transition-colors ${
                      viewMode === 'compact'
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs'
                        : 'text-zinc-400 hover:text-zinc-600'
                    }`}
                    title="Compact view"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* PRODUCT CARDS */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="aspect-square bg-zinc-200 dark:bg-zinc-900 animate-pulse rounded-2xl" />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white dark:bg-[#141414] border border-zinc-200 dark:border-zinc-800 rounded-2xl p-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-400 mx-auto">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold">No matching hardware found</h3>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Try adjusting your price slider, clear your search query, or select another category.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 rounded-xl bg-[#263EF6] text-white font-semibold text-xs hover:bg-[#1e33d6] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
                  : 'grid-cols-1 sm:grid-cols-2'
              }`}>
                {filteredProducts.map((p) => {
                  const coverImage = p.images && p.images.length > 0
                    ? p.images[0]
                    : 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800&auto=format&fit=crop&q=80';
                  
                  const isWishlisted = wishlist.includes(p.id);
                  const isAdding = addingId === p.id;
                  const discountPercent = p.comparePrice && p.comparePrice > p.price
                    ? Math.round(((p.comparePrice - p.price) / p.comparePrice) * 100)
                    : null;

                  return (
                    <div
                      key={p.id}
                      className="group bg-white dark:bg-[#141414] border border-zinc-200/90 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:border-[#263EF6]/40 transition-all duration-300 flex flex-col justify-between"
                    >
                      {/* CARD IMAGE & HOVER CONTROLS */}
                      <div className="relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={coverImage}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                        />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                          {p.badge && (
                            <span className="px-2.5 py-1 rounded-md text-[10px] font-extrabold tracking-wider uppercase bg-[#263EF6] text-white shadow-md">
                              {p.badge}
                            </span>
                          )}
                          {discountPercent && (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-600 text-white shadow-md">
                              -{discountPercent}%
                            </span>
                          )}
                        </div>

                        {/* Wishlist Button */}
                        <button
                          onClick={(e) => handleToggleWishlist(p.id, e)}
                          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 ${
                            isWishlisted
                              ? 'bg-rose-500 text-white shadow-md'
                              : 'bg-white/80 dark:bg-black/60 text-zinc-700 dark:text-zinc-200 hover:text-rose-500'
                          }`}
                          title="Wishlist"
                        >
                          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
                        </button>

                        {/* Quick View Overlay Button */}
                        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 flex gap-2">
                          <button
                            onClick={() => setQuickViewProduct(p)}
                            className="flex-1 py-2 px-3 rounded-xl bg-white/90 dark:bg-zinc-900/90 hover:bg-white dark:hover:bg-zinc-900 text-zinc-900 dark:text-white text-xs font-semibold backdrop-blur-md shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-1.5"
                          >
                            <Eye className="w-3.5 h-3.5 text-[#263EF6]" /> Quick View
                          </button>
                        </div>
                      </div>

                      {/* CARD CONTENT */}
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] ">
                            <span className="text-[#263EF6] uppercase font-bold tracking-wider">
                              {p.category}
                            </span>
                            <div className="flex items-center gap-1 text-amber-500 font-semibold">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                              <span>{p.rating?.toFixed(1) || '5.0'}</span>
                            </div>
                          </div>

                          <Link
                            href={`/shop/${p.id}`}
                            className="block font-bold text-base text-zinc-900 dark:text-white hover:text-[#263EF6] transition-colors leading-snug line-clamp-1"
                          >
                            {p.name}
                          </Link>

                          {p.tagline && (
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                              {p.tagline}
                            </p>
                          )}
                        </div>

                        {/* Pricing & Cart Action */}
                        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                          <div>
                            <div className="flex items-baseline gap-2">
                              <span className="text-lg  font-extrabold text-zinc-900 dark:text-white">
                                ${p.price.toFixed(2)}
                              </span>
                              {p.comparePrice && p.comparePrice > p.price && (
                                <span className="text-xs  text-zinc-400 line-through">
                                  ${p.comparePrice.toFixed(2)}
                                </span>
                              )}
                            </div>
                            <span className={`text-[10px]  ${
                              p.stock > 10 ? 'text-emerald-500' : p.stock > 0 ? 'text-amber-500' : 'text-rose-500'
                            }`}>
                              {p.stock > 10 ? 'In Stock' : p.stock > 0 ? `Only ${p.stock} left` : 'Out of stock'}
                            </span>
                          </div>

                          <button
                            onClick={(e) => handleAddToCart(p, e)}
                            disabled={p.stock === 0}
                            className={`p-2.5 rounded-xl font-semibold text-xs transition-all duration-150 active:scale-95 flex items-center gap-1.5 cursor-pointer ${
                              isAdding
                                ? 'bg-emerald-600 text-white'
                                : p.stock === 0
                                ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
                                : 'bg-[#263EF6] hover:bg-[#1e33d6] text-white shadow-md shadow-[#263EF6]/20'
                            }`}
                            title="Add to Cart"
                          >
                            {isAdding ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <>
                                <ShoppingBag className="w-4 h-4" />
                                <span className="hidden sm:inline">Add</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* QUICK VIEW MODAL */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs  text-zinc-400">Loading catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
