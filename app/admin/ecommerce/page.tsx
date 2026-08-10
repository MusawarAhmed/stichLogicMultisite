'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  Plus, Trash2, ShoppingBag, DollarSign, Package, CheckCircle2, Search, ArrowLeft, RefreshCw
} from 'lucide-react';
import { dbGetProducts, dbSaveProduct, dbDeleteProduct, dbGetOrders, dbUpdateOrderStatus } from '@/lib/db';
import { ActionButton, notify } from '@/components/UIFeedback';

export default function EcommercePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Hardware');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');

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

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !stock) return;

    setIsSubmitting(true);
    const newProduct = {
      name,
      category,
      price: parseFloat(price),
      stock: parseInt(stock, 10),
      status: parseInt(stock, 10) > 10 ? 'In Stock' : parseInt(stock, 10) > 0 ? 'Low Stock' : 'Out of Stock'
    };

    const updated = await dbSaveProduct(newProduct);
    setProducts(updated);
    setIsSubmitting(false);
    setIsModalOpen(false);

    setName('');
    setPrice('');
    setStock('');
    notify(`Product "${name}" added to database (Space Optimized)!`, 'success');
  };

  const handleDeleteProduct = async (id: string, prodName: string) => {
    if (!confirm(`Delete product "${prodName}"?`)) return;
    const updated = await dbDeleteProduct(id);
    setProducts(updated);
    notify(`Deleted product ${prodName}`, 'info');
  };

  const handleCycleOrderStatus = async (orderId: string, currentStatus: string) => {
    const statuses = ['Pending', 'Processing', 'Shipped', 'Completed', 'Cancelled'];
    const nextIndex = (statuses.indexOf(currentStatus) + 1) % statuses.length;
    const nextStatus = statuses[nextIndex];

    const updated = await dbUpdateOrderStatus(orderId, nextStatus);
    setOrders(updated);
    notify(`Order #${orderId} status changed to ${nextStatus}`, 'success');
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = filterCategory === 'All' || p.category === filterCategory;
    return matchesSearch && matchesCat;
  });

  const totalRevenue = orders.reduce((acc, o) => acc + (o.status !== 'Cancelled' ? o.total : 0), 0);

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
          <h1 className="text-2xl md:text-3xl font-light text-slate-900 dark:text-white">
            E-Commerce Pipeline & Inventory
          </h1>
          <p className="text-xs font-mono text-slate-500 dark:text-[#888] mt-1">
            1-CLICK PRODUCT MANAGEMENT / INSTANT ORDER FULFILLMENT
          </p>
        </div>

        <div className="flex gap-3">
          <ActionButton variant="secondary" onClick={loadData}>
            <RefreshCw className="w-3.5 h-3.5" />
            Reload Data
          </ActionButton>
          <ActionButton variant="primary" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-3.5 h-3.5" />
            Add Product
          </ActionButton>
        </div>
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Total Sales Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            ${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[10px] text-emerald-500 font-semibold mt-1">+18.5% this week</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Active Products</span>
            <Package className="w-4 h-4 text-[#F27D26]" />
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            {products.length}
          </div>
          <div className="text-[10px] text-slate-400 dark:text-[#666] mt-1">In Inventory Catalog</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Total Orders</span>
            <ShoppingBag className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            {orders.length}
          </div>
          <div className="text-[10px] text-emerald-500 font-semibold mt-1">100% Processed</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>DB Storage Format</span>
            <CheckCircle2 className="w-4 h-4 text-teal-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-teal-500 mt-2">
            COMPACT
          </div>
          <div className="text-[10px] text-slate-400 dark:text-[#666] mt-1">Zero Overhead Storage</div>
        </div>
      </div>

      {/* PRODUCTS TABLE */}
      <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 dark:border-[#1F1F22] flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Product Catalog Management</h2>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-1.5 text-xs text-slate-700 dark:text-[#AAA] focus:outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Hardware">Hardware</option>
              <option value="Software">Software</option>
              <option value="Security">Security</option>
              <option value="Networking">Networking</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-[#1A1A1D] text-slate-500 dark:text-[#555]">
              <tr>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">ID</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">PRODUCT NAME</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">CATEGORY</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">PRICE</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">STOCK</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">STATUS</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D] text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1F1F22] text-slate-700 dark:text-[#AAA]">
              {loading ? (
                <tr><td colSpan={7} className="p-6 text-center text-slate-400">Loading products...</td></tr>
              ) : filteredProducts.length === 0 ? (
                <tr><td colSpan={7} className="p-6 text-center text-slate-400">No products found.</td></tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-[#1C1C1F] transition-colors">
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{p.id}</td>
                    <td className="p-4 font-sans font-semibold text-slate-900 dark:text-white">{p.name}</td>
                    <td className="p-4">{p.category}</td>
                    <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">${p.price.toFixed(2)}</td>
                    <td className="p-4">{p.stock} units</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.stock > 10 ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' :
                        p.stock > 0 ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20' :
                        'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDeleteProduct(p.id, p.name)}
                        className="text-rose-500 hover:text-rose-700 dark:hover:text-rose-400 transition-colors p-1"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4 inline" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ORDERS TABLE */}
      <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 dark:border-[#1F1F22]">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Live Customer Orders & Fulfillment</h2>
          <p className="text-xs text-slate-500 dark:text-[#888] mt-0.5">Click any order status badge to instantly update its status!</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-[#1A1A1D] text-slate-500 dark:text-[#555]">
              <tr>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">ORDER_ID</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">CUSTOMER</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">TOTAL</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">ITEMS</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">STATUS (1-CLICK TOGGLE)</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D] text-right">DATE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1F1F22] text-slate-700 dark:text-[#AAA]">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-[#1C1C1F] transition-colors">
                  <td className="p-4 font-bold text-slate-900 dark:text-white">{o.id}</td>
                  <td className="p-4">
                    <div className="font-sans font-medium text-slate-900 dark:text-white">{o.customer}</div>
                    <div className="text-[10px] text-slate-400 dark:text-[#777]">{o.email}</div>
                  </td>
                  <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">${o.total.toFixed(2)}</td>
                  <td className="p-4">{o.items} items</td>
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

      {/* ADD PRODUCT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg p-6 w-full max-w-md shadow-xl">
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Add New Product</h2>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">PRODUCT NAME</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. AI Neural Accelerator"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">CATEGORY</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none"
                >
                  <option value="Hardware">Hardware</option>
                  <option value="Software">Software</option>
                  <option value="Security">Security</option>
                  <option value="Networking">Networking</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">PRICE ($)</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    placeholder="299.99"
                    className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">STOCK UNITS</label>
                  <input
                    required
                    type="number"
                    value={stock}
                    onChange={e => setStock(e.target.value)}
                    placeholder="50"
                    className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-[#AAA] dark:hover:text-white"
                >
                  Cancel
                </button>
                <ActionButton type="submit" loading={isSubmitting} variant="primary">
                  Save Product
                </ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
