'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight, ShieldCheck, RotateCcw, Truck, Headphones,
  ShoppingBag, Star, Check, Eye, Heart
} from 'lucide-react';
import { dbGetProducts, dbAddToCart, dbToggleWishlist, dbGetWishlist, Product } from '@/lib/db';
import { notify } from '@/components/UIFeedback';
import QuickViewModal from '@/components/QuickViewModal';

const CATEGORY_CARDS = [
  {
    name: 'Processors',
    href: '/shop?category=Processors',
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Wearables',
    href: '/shop?category=Wearables',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Audio',
    href: '/shop?category=Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
  },
  {
    name: 'Peripherals',
    href: '/shop?category=Peripherals',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80',
  },
];

export default function FrontendHome() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [addingId, setAddingId] = useState<string | null>(null);

  useEffect(() => {
    async function init() {
      const [prods, wish] = await Promise.all([dbGetProducts(), dbGetWishlist()]);
      setFeaturedProducts(prods);
      setWishlist(wish);
    }
    init();
  }, []);

  const handleAddToCart = async (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAddingId(product.id);
    await dbAddToCart(product, 1);
    notify(`Added "${product.name}" to cart!`, 'success');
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

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900 dark:bg-[#0A0A0A] dark:text-white selection:bg-[#263EF6] selection:text-white transition-colors">
      {/* HERO SECTION */}
      <section className="px-4 sm:px-6 pt-8 pb-12 md:pt-14 md:pb-16">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[#F5F5F7] dark:bg-[#141414] border border-zinc-200/70 dark:border-zinc-800/80 px-6 py-12 sm:px-12 sm:py-16 md:py-20 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 text-[11px] font-bold uppercase tracking-wider border border-zinc-200 dark:border-zinc-800">
              New Collection
            </span>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] text-zinc-900 dark:text-white">
              Discover Hardware <br className="hidden sm:block" />
              That Elevates Your <span className="text-[#263EF6] dark:text-[#A0FF00]">Setup</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Explore high-performance processors, neural wearables, and spatial audio handpicked for modern creators.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/shop"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#263EF6] hover:bg-[#1e33d6] text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-[#263EF6]/20 active:scale-95 flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Shop Now
              </Link>
              <Link
                href="/shop?category=All"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2"
              >
                Browse Categories
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* 4-Item Trust Bar */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto text-xs text-zinc-600 dark:text-zinc-400">
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#263EF6] dark:text-[#A0FF00] shrink-0" />
                <span className="font-medium">Secure Payment</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <RotateCcw className="w-4 h-4 text-[#263EF6] dark:text-[#A0FF00] shrink-0" />
                <span className="font-medium">Easy Returns</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Truck className="w-4 h-4 text-[#263EF6] dark:text-[#A0FF00] shrink-0" />
                <span className="font-medium">Fast Delivery</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Headphones className="w-4 h-4 text-[#263EF6] dark:text-[#A0FF00] shrink-0" />
                <span className="font-medium">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Shop by Category</h2>
            <Link
              href="/shop"
              className="text-xs sm:text-sm font-semibold text-[#263EF6] dark:text-[#A0FF00] hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {CATEGORY_CARDS.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group rounded-2xl bg-[#F5F5F7] dark:bg-[#141414] border border-zinc-200/60 dark:border-zinc-800/80 overflow-hidden hover:border-[#263EF6] transition-all duration-200 flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-200/50 dark:bg-zinc-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="px-4 py-3.5 flex items-center justify-between">
                  <span className="text-sm font-bold text-zinc-900 dark:text-white group-hover:text-[#263EF6] dark:group-hover:text-[#A0FF00] transition-colors">
                    {cat.name}
                  </span>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#263EF6] dark:group-hover:text-[#A0FF00] group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-10 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Featured Products</h2>
            <Link
              href="/shop"
              className="text-xs sm:text-sm font-semibold text-[#263EF6] dark:text-[#A0FF00] hover:underline flex items-center gap-1"
            >
              Browse All ({featuredProducts.length}) <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {featuredProducts.slice(0, 8).map((p) => {
              const coverImage = p.images && p.images.length > 0 ? p.images[0] : '';
              const isWishlisted = wishlist.includes(p.id);
              const isAdding = addingId === p.id;
              const discountPercent = p.comparePrice && p.comparePrice > p.price
                ? Math.round(((p.comparePrice - p.price) / p.comparePrice) * 100)
                : null;

              return (
                <div
                  key={p.id}
                  className="group bg-white dark:bg-[#141414] border border-zinc-200/80 dark:border-zinc-800 rounded-2xl overflow-hidden hover:shadow-lg hover:border-[#263EF6]/50 transition-all duration-200 flex flex-col justify-between"
                >
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-[#F5F5F7] dark:bg-zinc-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverImage}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                      {p.badge && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide bg-[#263EF6] text-white shadow-sm">
                          {p.badge}
                        </span>
                      )}
                      {discountPercent && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#A0FF00] text-black shadow-sm">
                          -{discountPercent}%
                        </span>
                      )}
                    </div>

                    <button
                      onClick={(e) => handleToggleWishlist(p.id, e)}
                      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-10 cursor-pointer ${
                        isWishlisted
                          ? 'bg-rose-500 text-white shadow-sm'
                          : 'bg-white/90 dark:bg-black/60 text-zinc-700 dark:text-zinc-300 hover:text-rose-500'
                      }`}
                      title="Save to wishlist"
                    >
                      <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
                    </button>

                    <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                      <button
                        onClick={() => setQuickViewProduct(p)}
                        className="w-full py-2 px-3 rounded-full bg-white/95 dark:bg-zinc-900/95 text-zinc-900 dark:text-white text-xs font-semibold shadow-md flex items-center justify-center gap-1.5 border border-zinc-200 dark:border-zinc-700 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#263EF6] dark:text-[#A0FF00]" /> Quick View
                      </button>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-zinc-500 dark:text-zinc-400 font-medium">{p.category}</span>
                        <div className="flex items-center gap-1 text-amber-500 font-semibold">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>{p.rating?.toFixed(1) || '5.0'}</span>
                        </div>
                      </div>

                      <Link
                        href={`/shop/${p.id}`}
                        className="block font-bold text-sm sm:text-base text-zinc-900 dark:text-white hover:text-[#263EF6] dark:hover:text-[#A0FF00] transition-colors line-clamp-1"
                      >
                        {p.name}
                      </Link>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
                        {p.tagline || p.description}
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-extrabold text-zinc-900 dark:text-white">
                          ${p.price.toFixed(2)}
                        </span>
                        {p.comparePrice && p.comparePrice > p.price && (
                          <span className="text-xs text-zinc-400 line-through">
                            ${p.comparePrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={(e) => handleAddToCart(p, e)}
                        disabled={p.stock === 0}
                        className={`px-3 py-2 rounded-full font-semibold text-xs transition-all active:scale-95 cursor-pointer flex items-center gap-1.5 ${
                          isAdding
                            ? 'bg-emerald-600 text-white'
                            : p.stock === 0
                            ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed'
                            : 'bg-[#263EF6] hover:bg-[#1e33d6] text-white shadow-sm'
                        }`}
                        title="Add to Cart"
                      >
                        {isAdding ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
                        <span>{isAdding ? 'Added' : 'Add'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
