import type { Metadata } from 'next';
import '../globals.css';
import Link from 'next/link';
import UserMenu from './UserMenu';
import CartDrawer from '@/components/CartDrawer';
import MegaMenu from '@/components/MegaMenu';
import { ThemeToggle } from '@/components/ThemeProvider';
import { ShoppingBag } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Stitch Logic | Modern Hardware & E-Commerce Store',
  description: 'Next-generation computing hardware, neural interfaces, spatial audio, and modular tech.',
};

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900 dark:bg-[#0A0A0A] dark:text-white font-sans antialiased selection:bg-[#263EF6] selection:text-white transition-colors duration-200">
      {/* Slim Top Announcement Bar */}
      <div className="bg-zinc-950 dark:bg-[#141414] text-white text-[11px] sm:text-xs py-2 px-4 text-center font-medium tracking-wide border-b border-zinc-800/60">
        <span>FREE EXPRESS SHIPPING ON ORDERS OVER $500</span>
        <span className="mx-2 text-zinc-500">•</span>
        <Link href="/shop" className="text-[#A0FF00] hover:underline font-semibold">
          Shop New Arrivals &rarr;
        </Link>
      </div>

      <header className="sticky top-0 z-50 flex items-center justify-between px-4 sm:px-6 py-3.5 bg-white/90 dark:bg-[#0A0A0A]/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/80 shadow-xs">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-[#263EF6] flex items-center justify-center font-bold text-white rounded-lg shadow-sm shadow-[#263EF6]/30 group-hover:scale-105 transition-transform">
              SL
            </div>
            <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white group-hover:text-[#263EF6] dark:group-hover:text-[#A0FF00] transition-colors">
              Stitch Logic
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold uppercase tracking-wider">
          <Link
            href="/shop"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#263EF6] text-white hover:bg-[#1e33d6] transition-all shadow-sm shadow-[#263EF6]/25"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Shop Store
          </Link>
          <MegaMenu />
          <Link href="/shop?category=Processors" className="text-zinc-600 dark:text-zinc-300 hover:text-[#263EF6] dark:hover:text-[#A0FF00] transition-colors">
            Processors
          </Link>
          <Link href="/shop?category=Wearables" className="text-zinc-600 dark:text-zinc-300 hover:text-[#263EF6] dark:hover:text-[#A0FF00] transition-colors">
            Wearables
          </Link>
          <Link href="/shop?category=Audio" className="text-zinc-600 dark:text-zinc-300 hover:text-[#263EF6] dark:hover:text-[#A0FF00] transition-colors">
            Audio
          </Link>
          <Link href="/admin/ecommerce" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors font-mono text-[11px]">
            Admin
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <CartDrawer />
          <UserMenu />
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="bg-zinc-50 dark:bg-[#0A0A0A] text-zinc-600 dark:text-zinc-300 border-t border-zinc-200 dark:border-zinc-800/80 py-16 px-6 transition-colors">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-[#263EF6] flex items-center justify-center font-bold text-white rounded-lg text-xs">
                SL
              </div>
              <h2 className="text-base font-bold text-zinc-900 dark:text-white">Stitch Logic</h2>
            </div>
            <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
              Precision hardware e-commerce platform delivering next-gen processors, neural telemetry wearables, and spatial audio.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-white mb-4">Hardware Store</h3>
            <ul className="space-y-2.5 text-xs text-zinc-500 dark:text-zinc-400">
              <li><Link href="/shop" className="hover:text-[#263EF6] dark:hover:text-[#A0FF00] transition-colors">Complete Store Catalog</Link></li>
              <li><Link href="/shop?category=Processors" className="hover:text-[#263EF6] dark:hover:text-white transition-colors">Quantum Core Processors</Link></li>
              <li><Link href="/shop?category=Wearables" className="hover:text-[#263EF6] dark:hover:text-white transition-colors">Neural Fabric Interfaces</Link></li>
              <li><Link href="/shop?category=Audio" className="hover:text-[#263EF6] dark:hover:text-white transition-colors">Spatial Audio Headsets</Link></li>
              <li><Link href="/shop?category=Networking" className="hover:text-[#263EF6] dark:hover:text-white transition-colors">Edge Telemetry Gateways</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-white mb-4">Customer Care</h3>
            <ul className="space-y-2.5 text-xs text-zinc-500 dark:text-zinc-400">
              <li><Link href="/shop" className="hover:text-[#263EF6] dark:hover:text-white transition-colors">Express Air Shipping</Link></li>
              <li><Link href="/shop" className="hover:text-[#263EF6] dark:hover:text-white transition-colors">2-Year Hardware Warranty</Link></li>
              <li><Link href="/shop" className="hover:text-[#263EF6] dark:hover:text-white transition-colors">30-Day Returns</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-xs uppercase tracking-wider text-zinc-900 dark:text-white mb-4">Admin &amp; System</h3>
            <ul className="space-y-2.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono text-[11px]">
              <li><Link href="/admin/ecommerce" className="text-[#263EF6] dark:text-[#A0FF00] hover:underline flex items-center gap-1.5">E-Commerce Admin &rarr;</Link></li>
              <li className="flex items-center gap-2 pt-2">
                <span className="w-2 h-2 rounded-full bg-[#00FFA0] animate-pulse" />
                <span className="text-emerald-600 dark:text-[#00FFA0] font-semibold">Store Telemetry Live</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; 2026 Stitch Logic Inc. All rights reserved.</p>
          <div className="flex gap-6 font-mono text-[11px]">
            <Link href="/shop" className="hover:text-zinc-900 dark:hover:text-zinc-300">Catalog</Link>
            <Link href="/admin/ecommerce" className="hover:text-zinc-900 dark:hover:text-zinc-300">Admin</Link>
            <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300">Privacy</Link>
            <Link href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
