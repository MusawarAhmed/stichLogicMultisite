'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { 
  Sun, Moon, ShoppingCart, BookOpen, LayoutDashboard, Megaphone, Users, FileText, ArrowRight, ChevronDown, ChevronRight
} from 'lucide-react';
import { useAdminTheme } from './AdminThemeContext';
import { PreloaderBar, ToastContainer, notify } from './UIFeedback';

export default function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get('tab');
  const { theme, toggleTheme } = useAdminTheme();
  const [latency, setLatency] = useState(14);
  const [expandedMenu, setExpandedMenu] = useState<string | null>('EDUCATION & LMS');

  useEffect(() => {
    // Randomize slight latency ping for realistic feel
    const interval = setInterval(() => {
      setLatency(Math.floor(8 + Math.random() * 12));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { href: '/admin/ecommerce', label: 'E-COMMERCE HUB', num: '01', color: 'hover:border-[#F27D26]', icon: ShoppingCart },
    { 
      href: '/admin/education', 
      label: 'EDUCATION & LMS', 
      num: '02', 
      color: 'hover:border-[#A855F7]', 
      icon: BookOpen,
      subItems: [
        { label: 'Overview Dashboard', href: '/admin/education' },
        { label: 'Course Manager', href: '/admin/education?tab=courses' },
        { label: 'Materials (VU)', href: '/admin/education?tab=materials' },
        { label: 'Past Papers', href: '/admin/education?tab=past_papers' },
        { label: 'Quizzes', href: '/admin/education?tab=quizzes' }
      ]
    },
    { href: '/admin/dashboard', label: 'SAAS CONTROLS', num: '03', color: 'hover:border-[#60A5FA]', icon: LayoutDashboard },
    { href: '/admin/promo', label: 'PROMO LANDINGS', num: '04', color: 'hover:border-[#EAB308]', icon: Megaphone },
    { href: '/admin/users', label: 'USER MANAGEMENT', num: '05', color: 'hover:border-[#4ADE80]', icon: Users },
  ];

  const isLight = theme === 'light';

  return (
    <div className={`flex flex-col h-screen w-full font-sans transition-colors duration-200 overflow-hidden ${
      isLight ? 'bg-slate-50 text-slate-900' : 'bg-[#0A0A0B] text-[#E0E0E0]'
    }`}>
      <PreloaderBar />
      <ToastContainer />

      {/* HEADER */}
      <header className={`flex items-center justify-between px-6 py-3 border-b shrink-0 z-20 transition-colors ${
        isLight ? 'bg-white border-slate-200 shadow-xs' : 'bg-[#121214] border-[#2A2A2D]'
      }`}>
        <div className="flex items-center gap-4">
          <Link href="/admin" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-[#F27D26] flex items-center justify-center font-bold text-black rounded text-sm tracking-wider shadow-sm transition-transform group-hover:scale-105">
              SL
            </div>
            <div className="flex items-baseline gap-2">
              <h1 className={`text-base font-bold tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>
                STITCH LOGIC
              </h1>
              <span className={`text-xs font-mono tracking-wide ${isLight ? 'text-slate-500' : 'text-[#666]'}`}>
                / GLOBAL ARCHITECTURE
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-5">
          {/* Status Indicator */}
          <div className={`hidden md:flex items-center gap-4 text-xs font-mono uppercase tracking-widest ${
            isLight ? 'text-slate-500' : 'text-[#888]'
          }`}>
            <span className="flex items-center gap-1.5 text-emerald-500 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              ONLINE
            </span>
            <span className="opacity-70">IDX-PROD-01</span>
          </div>

          {/* LIGHT / DARK MODE TOGGLE BUTTON */}
          <button
            onClick={() => {
              toggleTheme();
              notify(`Switched to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, 'info');
            }}
            className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md border transition-all duration-150 active:scale-95 cursor-pointer ${
              isLight
                ? 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-800'
                : 'bg-[#1C1C1F] hover:bg-[#28282C] border-[#333] text-amber-400'
            }`}
            title="Toggle Light / Dark Mode"
          >
            {isLight ? (
              <>
                <Moon className="w-3.5 h-3.5 text-slate-700" />
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Light Mode</span>
              </>
            )}
          </button>

          {/* Quick User Avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#F27D26] to-amber-500 flex items-center justify-center text-black font-bold text-xs shadow-xs">
            A
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <div className="flex flex-1 overflow-hidden">
        {/* SIDEBAR */}
        <aside className={`w-64 border-r flex flex-col shrink-0 overflow-y-auto transition-colors ${
          isLight ? 'bg-white border-slate-200' : 'bg-[#121214] border-[#2A2A2D]'
        }`}>
          <nav className="p-4 space-y-1.5 flex-1">
            <div className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-3 mt-1 ${
              isLight ? 'text-slate-400' : 'text-[#555]'
            }`}>
              Core Architecture Modules
            </div>

            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const hasSubItems = !!item.subItems;
              const isExpanded = expandedMenu === item.label;
              const Icon = item.icon;
              return (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => {
                      if (hasSubItems) {
                        e.preventDefault();
                        setExpandedMenu(isExpanded ? null : item.label);
                      }
                    }}
                    className={`flex items-center justify-between px-3 py-2.5 rounded text-xs font-semibold tracking-wide border-l-2 transition-all duration-150 active:scale-[0.98] ${
                      isActive
                        ? isLight
                          ? `bg-slate-100 text-slate-900 border-[${item.color.split('[')[1].split(']')[0]}] shadow-xs`
                          : `bg-[#1C1C1F] text-white border-[${item.color.split('[')[1].split(']')[0]}]`
                        : isLight
                        ? 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-transparent'
                        : 'text-[#999] hover:bg-[#1C1C1F] hover:text-white border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? `text-[${item.color.split('[')[1].split(']')[0]}]` : 'opacity-60'}`} />
                      <span>{item.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`font-mono text-[10px] ${isLight ? 'text-slate-400' : 'text-[#555]'}`}>
                        {item.num}
                      </span>
                      {hasSubItems && (
                        isExpanded ? <ChevronDown className="w-3 h-3 opacity-60" /> : <ChevronRight className="w-3 h-3 opacity-60" />
                      )}
                    </div>
                  </Link>
                  
                  {/* Dropdown Menu */}
                  {hasSubItems && isExpanded && (
                    <div className="mt-1 mb-2 ml-4 pl-3 border-l border-slate-200 dark:border-[#333] space-y-1">
                      {item.subItems.map((subItem) => {
                        const currentFullUrl = currentTab ? `${pathname}?tab=${currentTab}` : pathname;
                        const isSubActive = subItem.href === currentFullUrl || (subItem.href === pathname && currentTab === 'overview');
                        
                        return (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className={`block px-3 py-1.5 rounded text-xs transition-colors ${
                              isSubActive
                                ? isLight 
                                  ? 'text-[#A855F7] font-semibold bg-slate-100' 
                                  : 'text-[#A855F7] font-semibold bg-[#1C1C1F]'
                                : isLight
                                  ? 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                                  : 'text-[#888] hover:text-white hover:bg-[#1C1C1F]'
                            }`}
                          >
                            {subItem.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className={`h-px my-5 ${isLight ? 'bg-slate-200' : 'bg-[#2A2A2D]'}`}></div>

            <div className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-3 ${
              isLight ? 'text-slate-400' : 'text-[#555]'
            }`}>
              Client Frontend
            </div>

            <Link
              href="/"
              className={`flex items-center justify-between px-3 py-2 rounded text-xs font-semibold transition-colors ${
                isLight ? 'text-slate-600 hover:bg-slate-100' : 'text-[#999] hover:bg-[#1C1C1F] hover:text-white'
              }`}
            >
              <span>VIEW FRONTEND</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#F27D26]" />
            </Link>

            <div className={`h-px my-5 ${isLight ? 'bg-slate-200' : 'bg-[#2A2A2D]'}`}></div>

            <div className={`text-[10px] font-bold uppercase tracking-[0.2em] mb-2 ${
              isLight ? 'text-slate-400' : 'text-[#555]'
            }`}>
              Database Status
            </div>

            <div className={`flex items-center justify-between px-3 py-2 rounded text-xs font-mono ${
              isLight ? 'bg-slate-100 text-slate-700' : 'bg-[#1A1A1D] text-[#888]'
            }`}>
              <span>SUPABASE DB</span>
              <span className="text-emerald-500 font-bold text-[10px] uppercase">1-CLICK FAST</span>
            </div>
          </nav>

          {/* DEPLOYMENT TELEMETRY CARD */}
          <div className={`p-4 border-t ${isLight ? 'border-slate-200' : 'border-[#2A2A2D]'}`}>
            <div className={`p-3 rounded-md ${isLight ? 'bg-slate-100 border border-slate-200' : 'bg-[#1C1C1F]'}`}>
              <div className={`text-[10px] mb-1.5 uppercase font-bold flex justify-between items-center ${
                isLight ? 'text-slate-500' : 'text-[#777]'
              }`}>
                <span>System Latency</span>
                <span className="text-emerald-500 font-mono font-semibold">{latency}ms</span>
              </div>
              <div className={`w-full h-1.5 rounded-full overflow-hidden ${isLight ? 'bg-slate-200' : 'bg-black'}`}>
                <div className="bg-[#F27D26] w-full h-full animate-pulse"></div>
              </div>
              <div className={`flex justify-between mt-2 text-[9px] font-mono ${
                isLight ? 'text-slate-500' : 'text-[#888]'
              }`}>
                <span>100% READY</span>
                <span>CACHE HOT</span>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className={`flex-1 flex flex-col overflow-auto ${
          isLight ? 'bg-slate-50 text-slate-900' : 'bg-[#0A0A0B] text-[#E0E0E0]'
        }`}>
          {children}
        </main>
      </div>

      {/* FOOTER */}
      <footer className={`h-8 border-t flex items-center px-6 justify-between text-[10px] font-mono shrink-0 transition-colors ${
        isLight ? 'bg-white border-slate-200 text-slate-500' : 'bg-[#121214] border-[#2A2A2D] text-[#555]'
      }`}>
        <div>&copy; 2026 STITCH LOGIC FRAMEWORK &bull; FAST REALTIME ENGINE</div>
        <div className="flex gap-6">
          <span>SESSIONS: ACTIVE</span>
          <span>LATENCY: {latency}ms</span>
          <span className="text-[#F27D26] font-semibold">STABLE 1-CLICK BUILD</span>
        </div>
      </footer>
    </div>
  );
}
