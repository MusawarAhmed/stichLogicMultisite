'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  Plus, Trash2, ShoppingBag, DollarSign, Package, CheckCircle2, Search, ArrowLeft, 
  RefreshCw, Edit3, Copy, AlertTriangle, ExternalLink, Image as ImageIcon, Sparkles
} from 'lucide-react';
import { dbGetProducts, dbSaveProduct, dbDeleteProduct, dbGetOrders, dbUpdateOrderStatus, Product } from '@/lib/db';
import { ActionButton, notify } from '@/components/UIFeedback';
import ImageUploader from '@/components/ImageUploader';

const CATEGORIES = ['All', 'Processors', 'Wearables', 'Audio', 'Peripherals', 'Networking', 'Cybernetics', 'Hardware'];
const BADGES = ['', 'HOT', 'NEW', 'SALE', 'BESTSELLER', 'LIMITED', 'TOP RATED', 'POPULAR'];

export default function EcommerceAdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStock, setFilterStock] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState('Processors');
  const [price, setPrice] = useState('');
  const [comparePrice, setComparePrice] = useState('');
  const [stock, setStock] = useState('');
  const [sku, setSku] = useState('');
  const [badge, setBadge] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [featuresText, setFeaturesText] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    const [pData, oData] = await Promise.all([dbGetProducts(), dbGetOrders()]);
    setProducts(pData);
    setOrders(oData);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAddModal = () => {
    setEditingId(null);
    setName('');
    setTagline('');
    setCategory('Processors');
    setPrice('');
    setComparePrice('');
    setStock('25');
    setSku(`SKU-${Math.floor(1000 + Math.random() * 9000)}`);
    setBadge('');
    setDescription('');
    setImages([]);
    setFeaturesText('');
    setIsModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingId(p.id);
    setName(p.name);
    setTagline(p.tagline || '');
    setCategory(p.category || 'Processors');
    setPrice(p.price.toString());
    setComparePrice(p.comparePrice ? p.comparePrice.toString() : '');
    setStock(p.stock.toString());
    setSku(p.sku || '');
    setBadge(p.badge || '');
    setDescription(p.description || '');
    setImages(p.images || []);
    setFeaturesText(p.features ? p.features.join('\n') : '');
    setIsModalOpen(true);
  };

  const handleDuplicate = async (p: Product) => {
    const duplicated: Partial<Product> = {
      ...p,
      id: `PROD-${Math.floor(100 + Math.random() * 900)}`,
      name: `${p.name} (Copy)`,
      sku: `${p.sku}-CPY`,
    };
    const updated = await dbSaveProduct(duplicated);
    setProducts(updated);
    notify(`Duplicated "${p.name}"!`, 'success');
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !stock) {
      notify('Please fill out name, price, and stock', 'error');
      return;
    }

    setIsSubmitting(true);
    const numPrice = parseFloat(price);
    const numCompare = comparePrice ? parseFloat(comparePrice) : undefined;
    const numStock = parseInt(stock, 10);

    const productPayload: any = {
      id: editingId || `PROD-${Math.floor(100 + Math.random() * 900)}`,
      name,
      tagline,
      category,
      price: numPrice,
      comparePrice: numCompare,
      stock: numStock,
      sku: sku || `SKU-${Date.now().toString().slice(-4)}`,
      badge: badge || undefined,
      description,
      images: images.length > 0 ? images : [
        'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=1000&auto=format&fit=crop&q=80'
      ],
      features: featuresText.split('\n').map(s => s.trim()).filter(Boolean),
      status: numStock > 10 ? 'In Stock' : numStock > 0 ? 'Low Stock' : 'Out of Stock'
    };

    const updated = await dbSaveProduct(productPayload);
    setProducts(updated);
    setIsSubmitting(false);
    setIsModalOpen(false);

    notify(
      editingId ? `Product "${name}" updated successfully!` : `Product "${name}" added to inventory!`,
      'success'
    );
  };

  const handleDeleteProduct = async (id: string, prodName: string) => {
    if (!confirm(`Are you sure you want to delete "${prodName}"?`)) return;
    const updated = await dbDeleteProduct(id);
    setProducts(updated);
    notify(`Deleted product "${prodName}"`, 'info');
  };

  const handleCycleOrderStatus = async (orderId: string, currentStatus: string) => {
    const statuses = ['Pending', 'Processing', 'Shipped', 'Completed', 'Cancelled'];
    const nextIndex = (statuses.indexOf(currentStatus) + 1) % statuses.length;
    const nextStatus = statuses[nextIndex];

    const updated = await dbUpdateOrderStatus(orderId, nextStatus);
    setOrders(updated);
    notify(`Order #${orderId} set to "${nextStatus}"`, 'success');
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.sku && p.sku.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCat = filterCategory === 'All' || p.category === filterCategory;
    const matchesStock = 
      filterStock === 'All' ||
      (filterStock === 'In Stock' && p.stock > 10) ||
      (filterStock === 'Low Stock' && p.stock > 0 && p.stock <= 10) ||
      (filterStock === 'Out of Stock' && p.stock === 0);

    return matchesSearch && matchesCat && matchesStock;
  });

  const totalRevenue = orders.reduce((acc, o) => acc + (o.status !== 'Cancelled' ? o.total : 0), 0);
  const totalStockUnits = products.reduce((acc, p) => acc + (p.stock || 0), 0);
  const totalInventoryValue = products.reduce((acc, p) => acc + ((p.price || 0) * (p.stock || 0)), 0);
  const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 10).length;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
      {/* PAGE HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#2A2A2D]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link href="/admin" className="text-xs font-mono text-[#F27D26] hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              BACK TO ADMIN
            </Link>
          </div>
          <h1 className="text-2xl md:text-3xl font-light text-slate-900 dark:text-white flex items-center gap-3">
            E-Commerce Pipeline & Inventory
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F27D26]/10 text-[#F27D26] font-mono border border-[#F27D26]/30">
              v2 Live
            </span>
          </h1>
          <p className="text-xs font-mono text-slate-500 dark:text-[#888] mt-1">
            DRAG & DROP IMAGE UPLOADER / LIVE INVENTORY / ORDER FULFILLMENT
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/shop"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-xs font-semibold text-zinc-900 dark:text-white border border-zinc-300 dark:border-zinc-700 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#F27D26]" />
            View Live Store
          </Link>
          <ActionButton variant="secondary" onClick={loadData}>
            <RefreshCw className="w-3.5 h-3.5" />
            Reload
          </ActionButton>
          <Link
            href="/admin/ecommerce/new"
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs rounded-lg transition-all duration-150 active:scale-95 bg-[#263EF6] hover:bg-[#1e33d6] text-white font-semibold shadow-sm shadow-[#263EF6]/20"
          >
            <Plus className="w-3.5 h-3.5" />
            Add New Product
          </Link>
        </div>
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-5 rounded-xl shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Total Sales Revenue</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            ${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[10px] text-emerald-500 font-semibold mt-1">From {orders.length} orders placed</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-5 rounded-xl shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Total Products & SKUs</span>
            <div className="w-8 h-8 rounded-lg bg-[#F27D26]/10 flex items-center justify-center text-[#F27D26]">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            {products.length} <span className="text-sm font-normal text-slate-400">({totalStockUnits} units)</span>
          </div>
          <div className="text-[10px] text-slate-400 dark:text-[#666] mt-1">In store catalog</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-5 rounded-xl shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Total Inventory Value</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
              <ShoppingBag className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            ${totalInventoryValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[10px] text-blue-500 font-semibold mt-1">Asset valuation</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-5 rounded-xl shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Inventory Health</span>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${lowStockCount > 0 ? 'bg-amber-500/10 text-amber-500' : 'bg-teal-500/10 text-teal-500'}`}>
              {lowStockCount > 0 ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            </div>
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            {lowStockCount > 0 ? `${lowStockCount} Low Stock` : 'Healthy'}
          </div>
          <div className="text-[10px] text-slate-400 dark:text-[#666] mt-1">Real-time status check</div>
        </div>
      </div>

      {/* PRODUCTS TABLE CARD */}
      <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-xl overflow-hidden shadow-xs">
        <div className="p-5 border-b border-slate-200 dark:border-[#1F1F22] flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              Product Inventory & Media Management
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300">
                {filteredProducts.length} shown
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#888] mt-0.5">
              Click &quot;Edit&quot; on any item to modify specs or use the drag & drop photo uploader.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search name, ID, SKU..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
              />
            </div>
            
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-[#AAA] focus:outline-none"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
            </select>

            <select
              value={filterStock}
              onChange={(e) => setFilterStock(e.target.value)}
              className="bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-[#AAA] focus:outline-none"
            >
              <option value="All">All Stock Levels</option>
              <option value="In Stock">In Stock (&gt;10)</option>
              <option value="Low Stock">Low Stock (1-10)</option>
              <option value="Out of Stock">Out of Stock (0)</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-[#1A1A1D] text-slate-500 dark:text-[#666]">
              <tr>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">PRODUCT</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">CATEGORY</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">PRICE</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">STOCK</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">STATUS</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">RATING</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D] text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1F1F22] text-slate-700 dark:text-[#AAA]">
              {loading ? (
                <tr><td colSpan={7} className="p-8 text-center text-slate-400">Loading catalog...</td></tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No products matching search filters.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const coverImage = p.images && p.images.length > 0 ? p.images[0] : null;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50/80 dark:hover:bg-[#1C1C1F] transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shrink-0">
                            {coverImage ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={coverImage} alt={p.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-slate-400">
                                <ImageIcon className="w-5 h-5" />
                              </div>
                            )}
                            {p.badge && (
                              <span className="absolute top-0.5 right-0.5 px-1 py-0.2 rounded text-[8px] font-bold bg-[#F27D26] text-black">
                                {p.badge}
                              </span>
                            )}
                          </div>
                          <div>
                            <div className="font-sans font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                              {p.name}
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono flex items-center gap-2">
                              <span>ID: {p.id}</span>
                              {p.sku && <span>• SKU: {p.sku}</span>}
                              {p.images && <span>• {p.images.length} img</span>}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 text-[11px]">
                          {p.category}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="font-bold text-emerald-600 dark:text-emerald-400">
                          ${p.price.toFixed(2)}
                        </div>
                        {p.comparePrice && p.comparePrice > p.price && (
                          <div className="text-[10px] text-slate-400 line-through">
                            ${p.comparePrice.toFixed(2)}
                          </div>
                        )}
                      </td>

                      <td className="p-4">
                        <span className="font-bold">{p.stock}</span> units
                      </td>

                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          p.stock > 10 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' :
                          p.stock > 0 ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20' :
                          'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                        }`}>
                          {p.status}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-1 text-amber-500">
                          <span>★ {p.rating?.toFixed(1) || '5.0'}</span>
                          <span className="text-[10px] text-slate-400">({p.reviewsCount || 1})</span>
                        </div>
                      </td>

                      <td className="p-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            href={`/admin/ecommerce/${p.id}`}
                            className="p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 transition-colors inline-flex"
                            title="Edit Product"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDuplicate(p)}
                            className="p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 transition-colors"
                            title="Duplicate Product"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id, p.name)}
                            className="p-1.5 rounded-md hover:bg-rose-100 dark:hover:bg-rose-950/40 text-rose-600 transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ORDERS TABLE CARD */}
      <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-xl overflow-hidden shadow-xs">
        <div className="p-5 border-b border-slate-200 dark:border-[#1F1F22] flex justify-between items-center">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Customer Orders & Fulfillment</h2>
            <p className="text-xs text-slate-500 dark:text-[#888] mt-0.5">Click any status pill to cycle through fulfillment stages.</p>
          </div>
          <span className="text-xs font-mono text-emerald-500 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
            {orders.length} Active Orders
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-[#1A1A1D] text-slate-500 dark:text-[#666]">
              <tr>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">ORDER ID</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">CUSTOMER</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">ITEMS</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">TOTAL</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">STATUS (CLICK TO CYCLE)</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D] text-right">DATE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1F1F22] text-slate-700 dark:text-[#AAA]">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/80 dark:hover:bg-[#1C1C1F] transition-colors">
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{o.id}</td>
                  <td className="p-4">
                    <div className="font-sans font-medium text-slate-900 dark:text-white">{o.customer}</div>
                    <div className="text-[10px] text-slate-400 dark:text-[#777]">{o.email}</div>
                  </td>
                  <td className="p-4">{o.items} item(s)</td>
                  <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">${o.total.toFixed(2)}</td>
                  <td className="p-4">
                    <button
                      onClick={() => handleCycleOrderStatus(o.id, o.status)}
                      className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-transform active:scale-95 cursor-pointer ${
                        o.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' :
                        o.status === 'Processing' ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' :
                        o.status === 'Shipped' ? 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20' :
                        o.status === 'Cancelled' ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20' :
                        'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
                      }`}
                      title="Click to cycle status"
                    >
                      ● {o.status} &rarr;
                    </button>
                  </td>
                  <td className="p-4 text-right text-slate-400 dark:text-[#777]">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD / EDIT PRODUCT MODAL WITH IMAGE DRAG & DROP UPLOADER */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#222] rounded-2xl p-6 md:p-8 w-full max-w-2xl shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-zinc-800">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  {editingId ? 'Edit Product Details' : 'Add New Product'}
                  <Sparkles className="w-4 h-4 text-[#F27D26]" />
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                  Full product specification &amp; image gallery management
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white font-mono text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-6 mt-6">
              {/* BASIC INFORMATION */}
              <div className="space-y-4">
                <h3 className="text-xs font-mono font-bold tracking-wider text-[#F27D26] uppercase">
                  01. Basic Info
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1">
                      PRODUCT NAME *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="e.g. Quantum Core Processor v2"
                      className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1">
                      CATEGORY
                    </label>
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none"
                    >
                      {CATEGORIES.filter(c => c !== 'All').map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1">
                    SUBTITLE / TAGLINE
                  </label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={e => setTagline(e.target.value)}
                    placeholder="Short punchy highlight description"
                    className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                  />
                </div>
              </div>

              {/* PRICING & INVENTORY */}
              <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-zinc-800">
                <h3 className="text-xs font-mono font-bold tracking-wider text-[#F27D26] uppercase">
                  02. Pricing, Inventory &amp; Badge
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1">
                      PRICE ($) *
                    </label>
                    <input
                      required
                      type="number"
                      step="0.01"
                      value={price}
                      onChange={e => setPrice(e.target.value)}
                      placeholder="899.00"
                      className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1">
                      COMPARE PRICE ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={comparePrice}
                      onChange={e => setComparePrice(e.target.value)}
                      placeholder="1049.00"
                      className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1">
                      STOCK UNITS *
                    </label>
                    <input
                      required
                      type="number"
                      value={stock}
                      onChange={e => setStock(e.target.value)}
                      placeholder="25"
                      className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1">
                      BADGE
                    </label>
                    <select
                      value={badge}
                      onChange={e => setBadge(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none"
                    >
                      {BADGES.map(b => (
                        <option key={b} value={b}>{b ? b : 'None'}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1">
                      SKU CODE
                    </label>
                    <input
                      type="text"
                      value={sku}
                      onChange={e => setSku(e.target.value)}
                      placeholder="QCP-V2-01"
                      className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                    />
                  </div>
                </div>
              </div>

              {/* DRAG AND DROP IMAGE UPLOADER */}
              <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-zinc-800">
                <h3 className="text-xs font-mono font-bold tracking-wider text-[#F27D26] uppercase">
                  03. Product Images (Drag &amp; Drop)
                </h3>
                <ImageUploader
                  images={images}
                  onChange={setImages}
                  maxImages={6}
                />
              </div>

              {/* DESCRIPTION & BULLETS */}
              <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-zinc-800">
                <h3 className="text-xs font-mono font-bold tracking-wider text-[#F27D26] uppercase">
                  04. Detailed Description &amp; Highlights
                </h3>

                <div>
                  <label className="block text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1">
                    FULL DESCRIPTION
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Comprehensive description of materials, engineering, architecture..."
                    className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-500 dark:text-zinc-400 mb-1">
                    KEY BULLET FEATURES (1 PER LINE)
                  </label>
                  <textarea
                    rows={3}
                    value={featuresText}
                    onChange={e => setFeaturesText(e.target.value)}
                    placeholder="Sub-picosecond instruction pipelines&#10;Integrated Neural Tensor Acceleration Matrix&#10;Hardware-level zero-trust cryptographic coprocessor"
                    className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-zinc-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26] font-mono text-[11px]"
                  />
                </div>
              </div>

              {/* FOOTER ACTIONS */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <ActionButton type="submit" loading={isSubmitting} variant="primary">
                  {editingId ? 'Update Product' : 'Create Product'}
                </ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
