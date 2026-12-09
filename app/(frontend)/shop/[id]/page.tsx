'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, Star, ShoppingBag, Heart, Shield, Truck, RotateCcw, 
  Check, Zap, Share2, Sparkles, ChevronRight 
} from 'lucide-react';
import { dbGetProducts, dbGetProductById, dbAddToCart, dbToggleWishlist, dbGetWishlist, Product } from '@/lib/db';
import { notify } from '@/components/UIFeedback';

interface Props {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: Props) {
  const resolvedParams = use(params);
  const productId = resolvedParams.id;

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'shipping' | 'reviews'>('specs');

  useEffect(() => {
    async function load() {
      setLoading(true);
      const [found, allProducts, wishlist] = await Promise.all([
        dbGetProductById(productId),
        dbGetProducts(),
        dbGetWishlist(),
      ]);

      if (found) {
        setProduct(found);
        setIsWishlisted(wishlist.includes(found.id));
        const filteredRelated = allProducts
          .filter((p) => p.id !== found.id && p.category === found.category)
          .slice(0, 3);
        setRelated(
          filteredRelated.length > 0
            ? filteredRelated
            : allProducts.filter((p) => p.id !== found.id).slice(0, 3)
        );
      }
      setLoading(false);
    }
    load();
  }, [productId]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#263EF6] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs  text-zinc-400">Loading hardware telemetry...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
        <h2 className="text-2xl font-bold">Hardware Specification Not Found</h2>
        <p className="text-xs text-zinc-500 max-w-sm">
          The requested product ID &quot;{productId}&quot; could not be retrieved from the catalog database.
        </p>
        <Link
          href="/shop"
          className="px-5 py-2.5 rounded-xl bg-[#263EF6] text-white font-semibold text-xs hover:bg-[#1e33d6] transition-colors"
        >
          Return to Shop Catalog
        </Link>
      </div>
    );
  }

  const images = product.images && product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1000&auto=format&fit=crop&q=80'];

  const discountPercent = product.comparePrice && product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : null;

  const handleAddToCart = async () => {
    await dbAddToCart(product, quantity);
    setAdded(true);
    notify(`Added ${quantity}x "${product.name}" to cart!`, 'success');
    setTimeout(() => setAdded(false), 2000);
  };

  const handleToggleWishlist = async () => {
    const updated = await dbToggleWishlist(product.id);
    setIsWishlisted(updated.includes(product.id));
    notify(
      updated.includes(product.id) ? 'Saved to your wishlist!' : 'Removed from wishlist',
      'info'
    );
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      notify('Product link copied to clipboard!', 'success');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-900 dark:text-zinc-100 transition-colors py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* BREADCRUMB */}
        <nav className="flex items-center gap-2 text-xs  text-zinc-400">
          <Link href="/" className="hover:text-zinc-700 dark:hover:text-zinc-200">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/shop" className="hover:text-zinc-700 dark:hover:text-zinc-200">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href={`/shop?category=${product.category}`} className="text-[#263EF6] hover:underline">
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-zinc-700 dark:text-zinc-300 truncate max-w-xs">{product.name}</span>
        </nav>

        {/* HERO PRODUCT SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white dark:bg-[#141414] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-10 shadow-sm">
          {/* LEFT: GALLERY */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-inner group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images[selectedImage] || images[0]}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-[#263EF6] text-white shadow-md">
                  {product.badge}
                </span>
              )}

              {discountPercent && (
                <span className="absolute top-4 right-4 px-2.5 py-1 rounded-md text-xs font-bold bg-rose-600 text-white shadow-md">
                  -{discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      selectedImage === idx
                        ? 'border-[#263EF6] scale-105 shadow-md'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt="Thumbnail view" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: DETAILS & ACTIONS */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs  font-bold px-3 py-1 rounded-full bg-[#263EF6]/10 text-[#263EF6] border border-[#263EF6]/20 uppercase">
                  {product.category}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleShare}
                    className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-600 dark:hover:text-white transition-colors"
                    title="Share product link"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleToggleWishlist}
                    className={`p-2 rounded-full border transition-all ${
                      isWishlisted
                        ? 'bg-rose-500 border-rose-500 text-white'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-rose-500'
                    }`}
                    title="Save to wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
                  </button>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
                {product.name}
              </h1>

              {product.tagline && (
                <p className="text-sm font-medium text-[#263EF6]">
                  {product.tagline}
                </p>
              )}

              {/* Rating & SKU */}
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5 text-amber-500 font-bold">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating || 5)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-zinc-300 dark:text-zinc-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span>{product.rating?.toFixed(1) || '5.0'}</span>
                  <span className="text-zinc-400 font-normal">({product.reviewsCount || 1} verified customer reviews)</span>
                </div>
                <span className="text-zinc-300 dark:text-zinc-700">•</span>
                <span className=" text-zinc-400">SKU: {product.sku}</span>
              </div>

              {/* Price & Savings */}
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl  font-extrabold text-emerald-600 dark:text-emerald-400">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.comparePrice && product.comparePrice > product.price && (
                    <span className="text-base  text-zinc-400 line-through">
                      ${product.comparePrice.toFixed(2)}
                    </span>
                  )}
                  {discountPercent && (
                    <span className="text-xs font-bold  text-rose-500">
                      Save ${(product.comparePrice! - product.price).toFixed(2)} ({discountPercent}% OFF)
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-zinc-400">Taxes calculated at checkout. Free express shipping on orders over $500.</p>
              </div>

              {/* Stock Indicator */}
              <div className="flex items-center gap-2 text-xs">
                <span className={`w-2.5 h-2.5 rounded-full ${
                  product.stock > 10 ? 'bg-emerald-500 animate-pulse' : product.stock > 0 ? 'bg-amber-500' : 'bg-rose-500'
                }`} />
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                  {product.stock > 10 ? (
                    `In Stock (${product.stock} units available) — Dispatches within 24h`
                  ) : product.stock > 0 ? (
                    `Low Stock: Only ${product.stock} units remaining in inventory`
                  ) : (
                    'Temporarily Out of Stock'
                  )}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* ADD TO CART & BUY NOW */}
            <div className="space-y-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-zinc-300 dark:border-zinc-700 rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-900 w-full sm:w-auto justify-between sm:justify-start">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-sm hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 py-3 text-sm  font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 text-sm hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 w-full py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer ${
                    added
                      ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                      : product.stock === 0
                      ? 'bg-zinc-300 dark:bg-zinc-800 text-zinc-500 cursor-not-allowed'
                      : 'bg-[#263EF6] hover:bg-[#1e33d6] text-white shadow-[#263EF6]/20 active:scale-95'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" /> Add to Cart
                    </>
                  )}
                </button>
              </div>

              {/* Trust Features */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 text-center text-[11px] text-zinc-500">
                <div className="flex flex-col items-center gap-1">
                  <Shield className="w-4 h-4 text-emerald-500" />
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">2-Year Warranty</span>
                  <span className="text-[10px]">Manufacturer replacement</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Truck className="w-4 h-4 text-[#263EF6]" />
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">Express Shipping</span>
                  <span className="text-[10px]">Tracked air freight</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <RotateCcw className="w-4 h-4 text-blue-500" />
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">30-Day Guarantee</span>
                  <span className="text-[10px]">Hassle-free returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TABBED SPECIFICATIONS & FEATURES */}
        <div className="bg-white dark:bg-[#141414] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex border-b border-zinc-200 dark:border-zinc-800 gap-6 overflow-x-auto">
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-3 text-xs  font-bold uppercase tracking-wider transition-colors relative ${
                activeTab === 'specs'
                  ? 'text-[#263EF6] border-b-2 border-[#263EF6]'
                  : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
              }`}
            >
              Technical Specifications
            </button>
            <button
              onClick={() => setActiveTab('features')}
              className={`pb-3 text-xs  font-bold uppercase tracking-wider transition-colors relative ${
                activeTab === 'features'
                  ? 'text-[#263EF6] border-b-2 border-[#263EF6]'
                  : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
              }`}
            >
              Architecture &amp; Features
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`pb-3 text-xs  font-bold uppercase tracking-wider transition-colors relative ${
                activeTab === 'shipping'
                  ? 'text-[#263EF6] border-b-2 border-[#263EF6]'
                  : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
              }`}
            >
              Delivery &amp; Logistics
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 text-xs  font-bold uppercase tracking-wider transition-colors relative ${
                activeTab === 'reviews'
                  ? 'text-[#263EF6] border-b-2 border-[#263EF6]'
                  : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
              }`}
            >
              Verified Reviews ({product.reviewsCount || 1})
            </button>
          </div>

          {/* TAB 1: SPECS */}
          {activeTab === 'specs' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Hardware Engineering Parameters</h3>
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden divide-y divide-zinc-200 dark:divide-zinc-800 text-xs ">
                {product.specs && Object.keys(product.specs).length > 0 ? (
                  Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="grid grid-cols-1 sm:grid-cols-3 p-3.5 hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
                      <span className="text-zinc-400 uppercase font-semibold">{key}</span>
                      <span className="sm:col-span-2 text-zinc-900 dark:text-white font-medium">{value}</span>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
                      <span className="text-zinc-400 uppercase font-semibold">Model Identifier</span>
                      <span className="sm:col-span-2 text-zinc-900 dark:text-white">{product.sku}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
                      <span className="text-zinc-400 uppercase font-semibold">Category Classification</span>
                      <span className="sm:col-span-2 text-zinc-900 dark:text-white">{product.category}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
                      <span className="text-zinc-400 uppercase font-semibold">Operational Status</span>
                      <span className="sm:col-span-2 text-emerald-500 font-bold">{product.status}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: FEATURES */}
          {activeTab === 'features' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Key Capabilities &amp; Design Notes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.features && product.features.length > 0 ? (
                  product.features.map((f, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#263EF6]/10 text-[#263EF6] flex items-center justify-center shrink-0">
                        <Zap className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-900 dark:text-white">{f}</p>
                        <p className="text-[11px] text-zinc-500 mt-0.5">Optimized for low-thermal overhead and native Stitch engine integration.</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-zinc-500">Detailed feature notes included in user manual.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: SHIPPING */}
          {activeTab === 'shipping' && (
            <div className="space-y-4 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Global Express Logistics</h3>
              <p>
                All orders are packaged in static-dissipative, hermetically sealed military-grade enclosures to guarantee maximum product integrity during transit.
              </p>
              <ul className="list-disc pl-5 space-y-1  text-[11px]">
                <li>North America &amp; Europe: 2-3 Business Days via FedEx / DHL Express</li>
                <li>Asia-Pacific &amp; Middle East: 3-5 Business Days</li>
                <li>Signature confirmation and live GPS telemetry tracking included with every dispatch.</li>
              </ul>
            </div>
          )}

          {/* TAB 4: REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Customer Feedback &amp; Verification</h3>
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-zinc-900 dark:text-white">Dr. Aris Thorne</span>
                  <span className="text-zinc-400  text-[10px]">Verified Buyer • 4 days ago</span>
                </div>
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  &quot;Exceptional build quality and thermal stability. Plugged directly into our telemetry bench with zero configuration friction. Best hardware investment this quarter.&quot;
                </p>
              </div>
            </div>
          )}
        </div>

        {/* RELATED PRODUCTS */}
        {related.length > 0 && (
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold tracking-tight">Similar Hardware Configurations</h3>
              <Link href="/shop" className="text-xs  text-[#263EF6] hover:underline">
                View All &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/shop/${item.id}`}
                  className="group bg-white dark:bg-[#141414] border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden p-4 shadow-xs hover:shadow-lg hover:border-[#263EF6]/40 transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 mb-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.images && item.images.length > 0 ? item.images[0] : ''}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <span className="text-[10px]  uppercase text-[#263EF6] font-bold">
                      {item.category}
                    </span>
                    <h4 className="text-xs font-bold text-zinc-900 dark:text-white truncate mt-0.5">
                      {item.name}
                    </h4>
                    <div className="text-sm  font-bold text-emerald-600 dark:text-emerald-400 mt-2">
                      ${item.price.toFixed(2)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
