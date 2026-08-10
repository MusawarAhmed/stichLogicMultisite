'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  Plus, ArrowLeft, RefreshCw, CheckCircle2, TrendingUp, Target
} from 'lucide-react';
import { dbGetCampaigns, dbSaveCampaign } from '@/lib/db';
import { ActionButton, notify } from '@/components/UIFeedback';

export default function PromoPage() {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [variantA, setVariantA] = useState('');
  const [variantB, setVariantB] = useState('');

  const loadCampaigns = useCallback(async () => {
    setLoading(true);
    const data = await dbGetCampaigns();
    setCampaigns(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadCampaigns();
  }, [loadCampaigns]);

  const handleAddCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !variantA || !variantB) return;

    setIsSubmitting(true);
    const newCamp = {
      id: `CMP-${Math.floor(10 + Math.random() * 90)}`,
      name,
      variantA,
      variantB,
      conversionRate: `${(3 + Math.random() * 5).toFixed(1)}%`,
      status: 'Active'
    };

    const updated = await dbSaveCampaign(newCamp);
    setCampaigns(updated);
    setIsSubmitting(false);
    setIsModalOpen(false);
    setName('');
    setVariantA('');
    setVariantB('');
    notify(`Campaign "${name}" launched!`, 'success');
  };

  const handleToggleStatus = async (camp: any) => {
    const nextStatus = camp.status === 'Active' ? 'Draft' : 'Active';
    const updated = await dbSaveCampaign({ ...camp, status: nextStatus });
    setCampaigns(updated);
    notify(`Campaign ${camp.name} status: ${nextStatus}`, 'info');
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#2A2A2D]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link href="/admin" className="text-xs font-mono text-[#EAB308] hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              BACK TO ADMIN
            </Link>
          </div>
          <h1 className="text-2xl md:text-3xl font-light text-slate-900 dark:text-white">
            Promo Landings & Conversion Engine
          </h1>
          <p className="text-xs font-mono text-slate-500 dark:text-[#888] mt-1">
            A/B TESTING FUNNELS & EDGE CACHED LANDING PROMOTIONS
          </p>
        </div>

        <div className="flex gap-3">
          <ActionButton variant="secondary" onClick={loadCampaigns}>
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </ActionButton>
          <ActionButton variant="primary" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-3.5 h-3.5" />
            Create Campaign
          </ActionButton>
        </div>
      </div>

      {/* METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Average Funnel Conversion</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            5.8%
          </div>
          <div className="text-[10px] text-emerald-500 font-semibold mt-1">+2.1% vs benchmark</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Active A/B Experiments</span>
            <Target className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            {campaigns.filter(c => c.status === 'Active').length} Live
          </div>
          <div className="text-[10px] text-amber-500 font-semibold mt-1">Split Traffic Allocation</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Landing Page TTFB</span>
            <CheckCircle2 className="w-4 h-4 text-teal-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-teal-500 mt-2">
            18ms
          </div>
          <div className="text-[10px] text-slate-400 dark:text-[#666] mt-1">Edge Cached Globally</div>
        </div>
      </div>

      {/* CAMPAIGNS TABLE */}
      <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 dark:border-[#1F1F22]">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Active Conversion Campaigns</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-[#1A1A1D] text-slate-500 dark:text-[#555]">
              <tr>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">ID</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">CAMPAIGN NAME</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">VARIANT A (CONTROL)</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">VARIANT B (TEST)</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">CONVERSION RATE</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">STATUS (1-CLICK TOGGLE)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1F1F22] text-slate-700 dark:text-[#AAA]">
              {loading ? (
                <tr><td colSpan={6} className="p-6 text-center text-slate-400">Loading campaigns...</td></tr>
              ) : (
                campaigns.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-[#1C1C1F] transition-colors">
                    <td className="p-4 font-bold text-slate-900 dark:text-white">{c.id}</td>
                    <td className="p-4 font-sans font-semibold text-slate-900 dark:text-white">{c.name}</td>
                    <td className="p-4 text-slate-600 dark:text-[#888]">{c.variantA}</td>
                    <td className="p-4 text-[#F27D26] font-semibold">{c.variantB}</td>
                    <td className="p-4 font-bold text-emerald-600 dark:text-emerald-400">{c.conversionRate}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleStatus(c)}
                        className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-transform active:scale-95 cursor-pointer ${
                          c.status === 'Active'
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
                            : 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20'
                        }`}
                      >
                        ● {c.status} &rarr;
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE CAMPAIGN MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg p-6 w-full max-w-md shadow-xl">
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Create A/B Campaign</h2>
            <form onSubmit={handleAddCampaign} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">CAMPAIGN TITLE</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Black Friday Special"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#EAB308]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">VARIANT A (CONTROL HEADLINE)</label>
                <input
                  required
                  type="text"
                  value={variantA}
                  onChange={e => setVariantA(e.target.value)}
                  placeholder="Get 10% Discount"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#EAB308]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">VARIANT B (TEST HEADLINE)</label>
                <input
                  required
                  type="text"
                  value={variantB}
                  onChange={e => setVariantB(e.target.value)}
                  placeholder="Unlock 30-Day Free Access"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#EAB308]"
                />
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
                  Launch Campaign
                </ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
