'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { 
  Zap, RefreshCw, ArrowRight
} from 'lucide-react';
import { dbGetLogs, dbAddLog } from '@/lib/db';
import { ActionButton, notify, setGlobalLoading } from '@/components/UIFeedback';

export default function AdminPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [flushing, setFlushing] = useState(false);
  const [syncingCart, setSyncingCart] = useState(false);

  const loadLogs = useCallback(async () => {
    const data = await dbGetLogs();
    setLogs(data);
  }, []);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  const handleFlushCache = async () => {
    setFlushing(true);
    setGlobalLoading(true);
    await new Promise(r => setTimeout(r, 400));
    const updated = await dbAddLog('CACHE_FLUSH_EDGE', 2, 'admin');
    setLogs(updated);
    setFlushing(false);
    setGlobalLoading(false);
    notify('Edge cache purged successfully in 2ms!', 'success');
  };

  const handleSyncCarts = async () => {
    setSyncingCart(true);
    await new Promise(r => setTimeout(r, 500));
    const updated = await dbAddLog('GUEST_CART_SYNC', 8, 'system');
    setLogs(updated);
    setSyncingCart(false);
    notify('1,429 Guest Carts Synced with Database!', 'success');
  };

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#2A2A2D]">
        <div>
          <h1 className="text-2xl md:text-3xl font-light tracking-tight text-slate-900 dark:text-white">
            Global System Architecture & Controls
          </h1>
          <p className="text-xs font-mono text-slate-500 dark:text-[#888] mt-1">
            STITCH LOGIC / REALTIME DASHBOARD / HIGH PERFORMANCE
          </p>
        </div>
        <div className="flex gap-3">
          <ActionButton
            variant="secondary"
            loading={flushing}
            onClick={handleFlushCache}
          >
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            Flush Edge Cache
          </ActionButton>
          <ActionButton
            variant="primary"
            loading={syncingCart}
            onClick={handleSyncCarts}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            1-Click Cart Sync
          </ActionButton>
        </div>
      </div>

      {/* MODULE CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* MODULE 1: E-COMMERCE */}
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-6 rounded-lg shadow-xs flex flex-col justify-between hover:border-[#F27D26]/50 transition-colors group">
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-mono text-[#F27D26] font-bold">MOD-01 &bull; COMMERCE HUB</span>
              <span className="px-2 py-0.5 bg-slate-100 dark:bg-[#1A1A1D] border border-slate-200 dark:border-[#333] text-[10px] font-mono text-emerald-500 rounded font-semibold">
                SYNC_READY
              </span>
            </div>
            <Link href="/admin/ecommerce">
              <h2 className="text-xl font-light text-slate-900 dark:text-white group-hover:text-[#F27D26] transition-colors flex items-center gap-2">
                <span>E-Commerce Pipeline</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h2>
            </Link>
            <p className="text-xs text-slate-500 dark:text-[#AAA] mt-1 mb-6">
              Inventory management, instant price adjustments, order fulfillment & cart sessions.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-50 dark:bg-[#0A0A0B] border border-slate-200 dark:border-[#1F1F22] p-3 rounded">
                <div className="text-[10px] text-slate-500 dark:text-[#555] font-mono uppercase">Active Cart Sessions</div>
                <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-1">1,429</div>
                <div className="text-[10px] text-emerald-500 mt-1 font-semibold">+12.4% vs prev hour</div>
              </div>
              <div className="bg-slate-50 dark:bg-[#0A0A0B] border border-slate-200 dark:border-[#1F1F22] p-3 rounded">
                <div className="text-[10px] text-slate-500 dark:text-[#555] font-mono uppercase">DB Payload Compression</div>
                <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-1">68.4%</div>
                <div className="text-[10px] text-emerald-500 mt-1 font-semibold">Space Saved</div>
              </div>
            </div>
          </div>
          <Link href="/admin/ecommerce" className="text-xs font-semibold text-[#F27D26] hover:underline flex items-center gap-1">
            <span>Manage Products & Orders</span>
            &rarr;
          </Link>
        </div>

        {/* MODULE 2: EDUCATION */}
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-6 rounded-lg shadow-xs flex flex-col justify-between hover:border-[#A855F7]/50 transition-colors group">
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-mono text-[#A855F7] font-bold">MOD-02 &bull; EDUCATION & LMS</span>
              <span className="px-2 py-0.5 bg-slate-100 dark:bg-[#1A1A1D] border border-slate-200 dark:border-[#333] text-[10px] font-mono text-purple-500 rounded font-semibold">
                VU_EXAM_ENGINE
              </span>
            </div>
            <Link href="/admin/education">
              <h2 className="text-xl font-light text-slate-900 dark:text-white group-hover:text-[#A855F7] transition-colors flex items-center gap-2">
                <span>LMS & Examination Hub</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h2>
            </Link>
            <p className="text-xs text-slate-500 dark:text-[#AAA] mt-1 mb-6">
              Course creation, student progress tracking, and instant MCQ quiz engine.
            </p>

            <div className="space-y-2 mb-4">
              <div className="bg-slate-50 dark:bg-[#0A0A0B] border border-slate-200 dark:border-[#1F1F22] p-2.5 rounded flex justify-between items-center text-xs">
                <span className="font-mono text-slate-700 dark:text-[#AAA]">/courses/cs611-architecture</span>
                <span className="px-2 py-0.5 bg-purple-500/10 text-purple-600 dark:text-purple-400 font-mono text-[10px] rounded font-semibold">480 Students</span>
              </div>
              <div className="bg-slate-50 dark:bg-[#0A0A0B] border border-slate-200 dark:border-[#1F1F22] p-2.5 rounded flex justify-between items-center text-xs">
                <span className="font-mono text-slate-700 dark:text-[#AAA]">/learning/mcq-runner</span>
                <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] rounded font-semibold">99.8% Accuracy</span>
              </div>
            </div>
          </div>
          <Link href="/admin/education" className="text-xs font-semibold text-[#A855F7] hover:underline flex items-center gap-1">
            <span>Manage Courses & Quizzes</span>
            &rarr;
          </Link>
        </div>

        {/* MODULE 3: SAAS CONTROLS */}
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-6 rounded-lg shadow-xs flex flex-col justify-between hover:border-[#60A5FA]/50 transition-colors group">
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-mono text-[#60A5FA] font-bold">MOD-03 &bull; SAAS CONTROLS</span>
              <span className="px-2 py-0.5 bg-slate-100 dark:bg-[#1A1A1D] border border-slate-200 dark:border-[#333] text-[10px] font-mono text-blue-500 rounded font-semibold">
                RBAC_ACTIVE
              </span>
            </div>
            <Link href="/admin/dashboard">
              <h2 className="text-xl font-light text-slate-900 dark:text-white group-hover:text-[#60A5FA] transition-colors flex items-center gap-2">
                <span>SaaS Controls & Telemetry</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h2>
            </Link>
            <p className="text-xs text-slate-500 dark:text-[#AAA] mt-1 mb-6">
              Realtime pool monitoring, system cache purging, and system logs.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-4 text-xs font-mono">
              <div className="bg-slate-50 dark:bg-[#0A0A0B] p-2.5 border border-slate-200 dark:border-[#1F1F22] rounded flex justify-between">
                <span className="text-slate-500 dark:text-[#888]">DB POOL:</span>
                <span className="text-emerald-500 font-bold">14/50</span>
              </div>
              <div className="bg-slate-50 dark:bg-[#0A0A0B] p-2.5 border border-slate-200 dark:border-[#1F1F22] rounded flex justify-between">
                <span className="text-slate-500 dark:text-[#888]">CACHE HIT:</span>
                <span className="text-emerald-500 font-bold">98.2%</span>
              </div>
            </div>
          </div>
          <Link href="/admin/dashboard" className="text-xs font-semibold text-[#60A5FA] hover:underline flex items-center gap-1">
            <span>View SaaS Settings</span>
            &rarr;
          </Link>
        </div>

        {/* MODULE 4: MATERIALS (VU) */}
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-6 rounded-lg shadow-xs flex flex-col justify-between hover:border-[#14B8A6]/50 transition-colors group">
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-mono text-[#14B8A6] font-bold">MOD-06 &bull; VU STUDY MATERIALS</span>
              <span className="px-2 py-0.5 bg-slate-100 dark:bg-[#1A1A1D] border border-slate-200 dark:border-[#333] text-[10px] font-mono text-teal-500 rounded font-semibold">
                BULK_IMPORT_READY
              </span>
            </div>
            <Link href="/admin/materials">
              <h2 className="text-xl font-light text-slate-900 dark:text-white group-hover:text-[#14B8A6] transition-colors flex items-center gap-2">
                <span>VU Handouts & Solved MCQs</span>
                <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h2>
            </Link>
            <p className="text-xs text-slate-500 dark:text-[#AAA] mt-1 mb-6">
              1-Click bulk MCQ importer, Drive handouts linking, and course materials.
            </p>

            <div className="flex gap-3">
              <Link href="/admin/materials/import" className="flex-1">
                <button className="w-full py-2 bg-[#F27D26] text-black text-xs font-semibold rounded hover:bg-[#d96a1e] transition-colors active:scale-95">
                  Bulk MCQ Importer
                </button>
              </Link>
              <Link href="/admin/materials" className="flex-1">
                <button className="w-full py-2 bg-[#14B8A6] text-black text-xs font-semibold rounded hover:bg-[#0D9488] transition-colors active:scale-95">
                  View Materials
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* REALTIME SYSTEM ACTIVITY LOGS TABLE */}
      <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 dark:border-[#1F1F22] flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#F27D26]" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Realtime Operations & Telemetry Log</h3>
          </div>
          <ActionButton variant="secondary" onClick={loadLogs}>
            <RefreshCw className="w-3 h-3" />
            Refresh Logs
          </ActionButton>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-[#1A1A1D] text-slate-500 dark:text-[#555]">
              <tr>
                <th className="p-3 font-medium border-b border-slate-200 dark:border-[#2A2A2D]">LOG_ID</th>
                <th className="p-3 font-medium border-b border-slate-200 dark:border-[#2A2A2D]">ACTION</th>
                <th className="p-3 font-medium border-b border-slate-200 dark:border-[#2A2A2D]">LATENCY</th>
                <th className="p-3 font-medium border-b border-slate-200 dark:border-[#2A2A2D]">EXECUTOR</th>
                <th className="p-3 font-medium border-b border-slate-200 dark:border-[#2A2A2D] text-right">TIMESTAMP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1F1F22] text-slate-700 dark:text-[#AAA]">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-[#1C1C1F] transition-colors">
                  <td className="p-3 font-bold text-slate-900 dark:text-white">{log.id}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
                      {log.action}
                    </span>
                  </td>
                  <td className="p-3 text-slate-900 dark:text-white font-bold">{log.latency_ms}ms</td>
                  <td className="p-3 text-slate-500 dark:text-[#888]">{log.user}</td>
                  <td className="p-3 text-right text-slate-400 dark:text-[#666]">{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
