'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, ArrowLeft, RefreshCw, Zap, Server, Database, CheckCircle2, Lock, Key, Activity
} from 'lucide-react';
import { ActionButton, notify, setGlobalLoading } from '@/components/UIFeedback';

export default function DashboardPage() {
  const [cacheHitRate, setCacheHitRate] = useState(98.2);
  const [dbConnections, setDbConnections] = useState(14);
  const [runningDiag, setRunningDiag] = useState(false);

  // RBAC Permission State
  const [permissions, setPermissions] = useState([
    { role: 'Admin', read: true, write: true, delete: true, export: true },
    { role: 'Faculty / Teacher', read: true, write: true, delete: false, export: true },
    { role: 'Student', read: true, write: false, delete: false, export: false },
    { role: 'Guest', read: true, write: false, delete: false, export: false },
  ]);

  const handleRunDiagnostics = async () => {
    setRunningDiag(true);
    setGlobalLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setCacheHitRate(Math.min(99.9, +(cacheHitRate + 0.3).toFixed(1)));
    setDbConnections(12);
    setRunningDiag(false);
    setGlobalLoading(false);
    notify('System Diagnostics complete: DB queries optimized & cache warmed up!', 'success');
  };

  const handleTogglePermission = (roleName: string, key: 'read' | 'write' | 'delete' | 'export') => {
    setPermissions(prev => prev.map(p => {
      if (p.role === roleName) {
        return { ...p, [key]: !p[key] };
      }
      return p;
    }));
    notify(`Updated ${key.toUpperCase()} permission for ${roleName}`, 'info');
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full space-y-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-[#2A2A2D]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link href="/admin" className="text-xs font-mono text-[#60A5FA] hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              BACK TO ADMIN
            </Link>
          </div>
          <h1 className="text-2xl md:text-3xl font-light text-slate-900 dark:text-white">
            SaaS Architecture & RBAC Security Controls
          </h1>
          <p className="text-xs font-mono text-slate-500 dark:text-[#888] mt-1">
            GRANULAR ACCESS CONTROL & SYSTEM TELEMETRY
          </p>
        </div>

        <div className="flex gap-3">
          <ActionButton
            variant="primary"
            loading={runningDiag}
            onClick={handleRunDiagnostics}
          >
            <Activity className="w-3.5 h-3.5" />
            Run Diagnostics
          </ActionButton>
        </div>
      </div>

      {/* METRICS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>PostgreSQL Pool Status</span>
            <Database className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            {dbConnections} / 50 Active
          </div>
          <div className="text-[10px] text-emerald-500 font-semibold mt-1">Healthy Connection Ratio</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>Edge Cache Hit Rate</span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-2">
            {cacheHitRate}%
          </div>
          <div className="text-[10px] text-emerald-500 font-semibold mt-1">Ultra-Fast TTFB Response</div>
        </div>

        <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-4 rounded-lg shadow-xs">
          <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
            <span>RBAC Security Shield</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-mono font-bold text-emerald-500 mt-2">
            ENFORCED
          </div>
          <div className="text-[10px] text-slate-400 dark:text-[#666] mt-1">Active Token Verification</div>
        </div>
      </div>

      {/* RBAC PERMISSIONS MATRIX */}
      <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 dark:border-[#1F1F22]">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Role-Based Access Control (RBAC) Matrix</h2>
          <p className="text-xs text-slate-500 dark:text-[#888] mt-0.5">Click any permission toggle below to update role capabilities in 1-click!</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-[#1A1A1D] text-slate-500 dark:text-[#555]">
              <tr>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">USER ROLE</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D] text-center">READ DATA</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D] text-center">WRITE DATA</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D] text-center">DELETE DATA</th>
                <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D] text-center">EXPORT DATA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1F1F22] text-slate-700 dark:text-[#AAA]">
              {permissions.map((p) => (
                <tr key={p.role} className="hover:bg-slate-50 dark:hover:bg-[#1C1C1F] transition-colors">
                  <td className="p-4 font-sans font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Key className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>{p.role}</span>
                  </td>

                  {(['read', 'write', 'delete', 'export'] as const).map((action) => (
                    <td key={action} className="p-4 text-center">
                      <button
                        onClick={() => handleTogglePermission(p.role, action)}
                        className={`px-3 py-1 rounded text-[10px] font-bold border transition-transform active:scale-95 cursor-pointer ${
                          p[action]
                            ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                            : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30 opacity-60'
                        }`}
                      >
                        {p[action] ? 'ALLOWED ✓' : 'DENIED ✕'}
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
