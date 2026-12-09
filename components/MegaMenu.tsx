'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  Cpu,
  Headphones,
  Radio,
  Zap,
  Keyboard,
  Bot,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

const CATEGORIES = [
  {
    name: 'Processors',
    desc: '64-Qubit RISC-V & Neural Tensor Silicon',
    href: '/shop?category=Processors',
    icon: Cpu,
    badge: 'FLAGSHIP',
  },
  {
    name: 'Wearables',
    desc: 'EEG Biofeedback & Titanium Smartwatches',
    href: '/shop?category=Wearables',
    icon: Zap,
    badge: 'NEW',
  },
  {
    name: 'Audio',
    desc: 'Planar Magnetic Spatial Sound Headsets',
    href: '/shop?category=Audio',
    icon: Headphones,
  },
  {
    name: 'Peripherals',
    desc: '8000Hz Hall-Effect Magnetic Keydecks',
    href: '/shop?category=Peripherals',
    icon: Keyboard,
  },
  {
    name: 'Networking',
    desc: 'Hardened Industrial Edge Gateways',
    href: '/shop?category=Networking',
    icon: Radio,
  },
  {
    name: 'Cybernetics',
    desc: 'Modular Bionic Actuators & Robotics',
    href: '/shop?category=Cybernetics',
    icon: Bot,
    badge: 'LIMITED',
  },
];

const COLLECTIONS = [
  { label: 'All Hardware', href: '/shop' },
  { label: 'Featured Releases', href: '/shop?category=All' },
  { label: 'Best Sellers', href: '/shop?category=Processors' },
  { label: 'In Stock & Ready', href: '/shop' },
];

export default function MegaMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-200 hover:text-[#263EF6] dark:hover:text-[#A0FF00] transition-colors cursor-pointer"
        aria-expanded={open}
      >
        <span>Categories</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#263EF6] dark:text-[#A0FF00]' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50 w-[720px] max-w-[92vw]">
          <div className="bg-white dark:bg-[#141414] border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl p-6 grid grid-cols-12 gap-6 animate-in fade-in slide-in-from-top-2 duration-150">
            {/* Left: Categories Grid */}
            <div className="col-span-8 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#263EF6] dark:text-[#A0FF00]">
                  Hardware Divisions
                </span>
                <Link
                  href="/shop"
                  onClick={() => setOpen(false)}
                  className="text-[11px] font-mono text-zinc-500 hover:text-[#263EF6] dark:hover:text-[#A0FF00] flex items-center gap-1"
                >
                  View All <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <Link
                      key={cat.name}
                      href={cat.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-start gap-3 p-2.5 rounded-2xl hover:bg-[#E8EBFE]/60 dark:hover:bg-zinc-900 border border-transparent hover:border-[#263EF6]/30 transition-all"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#263EF6]/10 dark:bg-[#263EF6]/20 text-[#263EF6] dark:text-[#A0FF00] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-zinc-900 dark:text-white group-hover:text-[#263EF6] dark:group-hover:text-[#A0FF00] transition-colors">
                            {cat.name}
                          </span>
                          {cat.badge && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-[#A0FF00] text-black">
                              {cat.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                          {cat.desc}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right: Collections & Spotlight */}
            <div className="col-span-4 flex flex-col justify-between bg-zinc-50 dark:bg-[#0A0A0A] rounded-2xl p-4 border border-zinc-200/80 dark:border-zinc-800">
              <div className="space-y-2.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400">
                  Quick Collections
                </span>
                <ul className="space-y-1.5">
                  {COLLECTIONS.map((col) => (
                    <li key={col.label}>
                      <Link
                        href={col.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-[#263EF6] dark:hover:text-[#A0FF00] py-1 transition-colors"
                      >
                        <span>{col.label}</span>
                        <ArrowRight className="w-3 h-3 opacity-60" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-gradient-to-br from-[#263EF6] to-[#1a2bb8] text-white space-y-2">
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#A0FF00] uppercase">
                  <Sparkles className="w-3 h-3" /> Flagship Drop
                </div>
                <p className="text-xs font-bold leading-snug">
                  Quantum Core v2
                </p>
                <Link
                  href="/shop/PROD-101"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#A0FF00] hover:underline"
                >
                  Inspect Specs <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 pt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00FFA0]" />
                <span>2-Year Hardware Warranty</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
