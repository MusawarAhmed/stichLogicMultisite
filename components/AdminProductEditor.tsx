'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft, Save, Trash2, Plus, X, Globe, Tag, Layers,
  CheckCircle2, Package, Sparkles
} from 'lucide-react';
import { dbGetProductById, dbSaveProduct, dbDeleteProduct, Product } from '@/lib/db';
import { ActionButton, notify } from '@/components/UIFeedback';
import ImageUploader from '@/components/ImageUploader';

const CATEGORIES = ['Processors', 'Wearables', 'Audio', 'Peripherals', 'Networking', 'Cybernetics', 'Hardware'];
const BADGES = ['', 'HOT', 'NEW', 'SALE', 'BESTSELLER', 'LIMITED', 'TOP RATED', 'POPULAR'];

interface AdminProductEditorProps {
  productId?: string; // undefined = create new
}

export default function AdminProductEditor({ productId }: AdminProductEditorProps) {
  const router = useRouter();
  const isNew = !productId;

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);

  // General
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [handle, setHandle] = useState('');
  const [description, setDescription] = useState('');
  const [featured, setFeatured] = useState(true);

  // Media
  const [images, setImages] = useState<string[]>([]);

  // Pricing & Inventory
  const [price, setPrice] = useState('');
  const [comparePrice, setComparePrice] = useState('');
  const [stock, setStock] = useState('25');
  const [sku, setSku] = useState(`SKU-${Math.floor(1000 + Math.random() * 9000)}`);
  const [status, setStatus] = useState('In Stock');

  // Organize
  const [category, setCategory] = useState('Processors');
  const [badge, setBadge] = useState('');

  // Features & Specs
  const [featuresText, setFeaturesText] = useState('');
  const [specsList, setSpecsList] = useState<{ key: string; value: string }[]>([
    { key: 'Warranty', value: '2-Year Replacement' },
  ]);

  useEffect(() => {
    if (!productId) return;
    async function load() {
      setLoading(true);
      const found = await dbGetProductById(productId!);
      if (found) {
        setName(found.name);
        setTagline(found.tagline || '');
        setHandle(`/${found.id.toLowerCase()}`);
        setDescription(found.description || '');
        setFeatured(found.featured ?? true);
        setImages(found.images || []);
        setPrice(found.price.toString());
        setComparePrice(found.comparePrice ? found.comparePrice.toString() : '');
        setStock(found.stock.toString());
        setSku(found.sku || '');
        setStatus(found.status || 'In Stock');
        setCategory(found.category || 'Processors');
        setBadge(found.badge || '');
        setFeaturesText(found.features ? found.features.join('\n') : '');
        if (found.specs) {
          setSpecsList(Object.entries(found.specs).map(([key, value]) => ({ key, value })));
        }
      }
      setLoading(false);
    }
    load();
  }, [productId]);

  const handleAddSpec = () => {
    setSpecsList([...specsList, { key: '', value: '' }]);
  };

  const handleRemoveSpec = (idx: number) => {
    setSpecsList(specsList.filter((_, i) => i !== idx));
  };

  const handleSpecChange = (idx: number, field: 'key' | 'value', val: string) => {
    const next = [...specsList];
    next[idx][field] = val;
    setSpecsList(next);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !stock) {
      notify('Please fill out Product Title, Price, and Stock.', 'error');
      return;
    }

    setSaving(true);
    const numPrice = parseFloat(price);
    const numCompare = comparePrice ? parseFloat(comparePrice) : undefined;
    const numStock = parseInt(stock, 10);

    const specsRecord: Record<string, string> = {};
    specsList.forEach(({ key, value }) => {
      if (key.trim() && value.trim()) {
        specsRecord[key.trim()] = value.trim();
      }
    });

    const payload: Partial<Product> = {
      id: productId || `PROD-${Math.floor(100 + Math.random() * 900)}`,
      name,
      tagline,
      category,
      price: numPrice,
      comparePrice: numCompare,
      stock: numStock,
      sku: sku || `SKU-${Date.now().toString().slice(-4)}`,
      badge: badge || undefined,
      featured,
      description,
      images:
        images.length > 0
          ? images
          : ['https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1000&auto=format&fit=crop&q=80'],
      features: featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      specs: specsRecord,
      status: numStock === 0 ? 'Out of Stock' : numStock <= 10 ? 'Low Stock' : status,
    };

    await dbSaveProduct(payload);
    setSaving(false);
    notify(isNew ? `Created "${name}"!` : `Saved changes to "${name}"!`, 'success');
    router.push('/admin/ecommerce');
  };

  const handleDelete = async () => {
    if (!productId) return;
    if (!confirm(`Delete "${name}" permanently?`)) return;
    await dbDeleteProduct(productId);
    notify(`Deleted "${name}"`, 'info');
    router.push('/admin/ecommerce');
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-sm text-slate-400">
        Loading product details...
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="p-6 md:p-8 max-w-7xl mx-auto w-full space-y-6">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-zinc-800">
        <div className="space-y-1">
          <Link
            href="/admin/ecommerce"
            className="text-xs font-medium text-slate-500 hover:text-[#263EF6] dark:text-zinc-400 dark:hover:text-[#A0FF00] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Products / {isNew ? 'New Product' : name || productId}
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {isNew ? 'Create New Product' : name}
            </h1>
            {!isNew && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                ● {status}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {!isNew && (
            <button
              type="button"
              onClick={handleDelete}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </button>
          )}
          <Link
            href="/admin/ecommerce"
            className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-700 transition-colors"
          >
            Cancel
          </Link>
          <ActionButton type="submit" loading={saving} variant="primary">
            <Save className="w-3.5 h-3.5" />
            {isNew ? 'Publish Product' : 'Save Changes'}
          </ActionButton>
        </div>
      </div>

      {/* 2-COLUMN MEDUSA-STYLE LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT MAIN COLUMN (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* General Info Card */}
          <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-zinc-800 rounded-xl p-6 space-y-4 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">General Information</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                  Title *
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Quantum Core Processor v2"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                  Subtitle / Tagline
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="Short highlight for product cards"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                Handle (URL Slug)
              </label>
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="/quantum-core-v2"
                className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-xs text-slate-600 dark:text-zinc-300 focus:outline-none focus:border-[#263EF6]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                Description
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detailed product overview, materials, and engineering..."
                className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
              />
            </div>
          </div>

          {/* Media Card */}
          <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-zinc-800 rounded-xl p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Media Gallery</h2>
              <span className="text-xs text-slate-400">Drag &amp; drop or paste image URLs</span>
            </div>
            <ImageUploader images={images} onChange={setImages} maxImages={6} />
          </div>

          {/* Pricing & Inventory Card */}
          <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-zinc-800 rounded-xl p-6 space-y-4 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Pricing &amp; Inventory</h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                  Price ($) *
                </label>
                <input
                  required
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="899.00"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                  Compare Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={comparePrice}
                  onChange={(e) => setComparePrice(e.target.value)}
                  placeholder="1049.00"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                  Stock Units *
                </label>
                <input
                  required
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="25"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                  SKU
                </label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="QCP-V2-01"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
                />
              </div>
            </div>
          </div>

          {/* Features & Technical Specs Card */}
          <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-zinc-800 rounded-xl p-6 space-y-5 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Features &amp; Specifications</h2>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                Key Bullet Features (one per line)
              </label>
              <textarea
                rows={3}
                value={featuresText}
                onChange={(e) => setFeaturesText(e.target.value)}
                placeholder="Sub-picosecond instruction pipelines&#10;Integrated Neural Tensor Acceleration Matrix"
                className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                  Technical Attributes (Key / Value)
                </label>
                <button
                  type="button"
                  onClick={handleAddSpec}
                  className="text-xs font-semibold text-[#263EF6] dark:text-[#A0FF00] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Attribute
                </button>
              </div>

              <div className="space-y-2">
                {specsList.map((spec, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={spec.key}
                      onChange={(e) => handleSpecChange(idx, 'key', e.target.value)}
                      placeholder="e.g. Weight"
                      className="w-1/3 bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
                    />
                    <input
                      type="text"
                      value={spec.value}
                      onChange={(e) => handleSpecChange(idx, 'value', e.target.value)}
                      placeholder="e.g. 500g"
                      className="flex-1 bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#263EF6]"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveSpec(idx)}
                      className="p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR COLUMN (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Sales Channels & Status */}
          <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-zinc-800 rounded-xl p-6 space-y-4 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#263EF6] dark:text-[#A0FF00]" />
              Sales Channels &amp; Status
            </h2>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                Availability Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none"
              >
                <option value="In Stock">In Stock (Published)</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>

            <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-zinc-300 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="rounded accent-[#263EF6]"
              />
              <span>Feature on Storefront Homepage</span>
            </label>
          </div>

          {/* Organize Card */}
          <div className="bg-white dark:bg-[#141414] border border-slate-200 dark:border-zinc-800 rounded-xl p-6 space-y-4 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#263EF6] dark:text-[#A0FF00]" />
              Organize
            </h2>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1.5">
                Promotional Badge
              </label>
              <select
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#0A0A0A] border border-slate-300 dark:border-zinc-800 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none"
              >
                {BADGES.map((b) => (
                  <option key={b} value={b}>{b ? b : 'None'}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Summary Card */}
          <div className="bg-slate-50 dark:bg-[#141414] border border-slate-200 dark:border-zinc-800 rounded-xl p-5 space-y-2 text-xs text-slate-500 dark:text-zinc-400">
            <div className="flex items-center gap-2 font-semibold text-slate-800 dark:text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Instant Storefront Sync</span>
            </div>
            <p className="leading-relaxed">
              Changes saved here immediately update the live Shop catalog, Quick View modal, and Homepage.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
