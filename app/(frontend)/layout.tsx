import type {Metadata} from 'next';
import '../globals.css';
import Link from 'next/link';
import UserMenu from './UserMenu';
import { ChevronDown } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Stitch Logic | Digital Platform',
  description: 'The massive all-in-one digital platform for commerce, learning, and business.',
};

export default function FrontendLayout({children}: {children: React.ReactNode}) {
  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900 font-sans antialiased selection:bg-[#F27D26] selection:text-white">
      <header className='sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-zinc-200'>
        <div className='flex items-center gap-4'>
          <div className='w-8 h-8 bg-[#F27D26] flex items-center justify-center font-bold text-white rounded-sm'>SL</div>
          <h1 className='text-xl font-bold tracking-tight'>
            <Link href="/">Stitch Logic</Link> 
          </h1>
        </div>
        <nav className='hidden md:flex items-center gap-8 text-sm font-medium'>
          <Link href="#commerce" className="hover:text-[#F27D26] transition-colors">Commerce</Link>
          <Link href="#learning" className="hover:text-[#A855F7] transition-colors">Learning</Link>
          <Link href="#saas" className="hover:text-[#60A5FA] transition-colors">SaaS</Link>
          <Link href="#promo" className="hover:text-[#EAB308] transition-colors">Promo</Link>
          <Link href="/handouts" className="hover:text-[#14B8A6] transition-colors">VU Handouts</Link>
          <div className="relative group py-2">
            <Link href="/pastpapers" className="hover:text-[#F27D26] transition-colors flex items-center gap-1">
              Past Papers <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform" />
            </Link>
            <div className="absolute top-full left-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
              <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-2 w-56 flex flex-col gap-1">
                <Link href="/pastpapers?type=midterm" className="px-4 py-2 hover:bg-orange-50 hover:text-[#F27D26] text-slate-700 text-sm font-medium rounded-lg transition-colors">VU Midterm Past Papers</Link>
                <Link href="/pastpapers?type=current-mid" className="px-4 py-2 hover:bg-orange-50 hover:text-[#F27D26] text-slate-700 text-sm font-medium rounded-lg transition-colors">VU Current Midterm Papers</Link>
                <Link href="/pastpapers?type=finalterm" className="px-4 py-2 hover:bg-orange-50 hover:text-[#F27D26] text-slate-700 text-sm font-medium rounded-lg transition-colors">VU Final Term Past Papers</Link>
                <Link href="/pastpapers?type=current-final" className="px-4 py-2 hover:bg-orange-50 hover:text-[#F27D26] text-slate-700 text-sm font-medium rounded-lg transition-colors">Current VU Final Term Papers</Link>
              </div>
            </div>
          </div>
          <Link href="/quizzes" className="hover:text-[#F59E0B] transition-colors">Practice Quizzes</Link>
        </nav>
        <div className='flex items-center gap-4'>
          <UserMenu />
        </div>
      </header>
      
      <main className='flex-1 flex flex-col'>
        {children}
      </main>
      
      <footer className='bg-zinc-50 border-t border-zinc-200 py-12 px-6'>
        <div className='max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8'>
          <div>
            <div className='flex items-center gap-3 mb-4'>
              <div className='w-6 h-6 bg-[#F27D26] flex items-center justify-center font-bold text-white rounded-sm text-xs'>SL</div>
              <h2 className='text-base font-bold'>Stitch Logic</h2>
            </div>
            <p className="text-zinc-500 text-sm">Building the global digital architecture for tomorrow&apos;s businesses.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm">Platform</h3>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><Link href="#commerce" className="hover:text-zinc-900">E-Commerce</Link></li>
              <li><Link href="#learning" className="hover:text-zinc-900">LMS & Education</Link></li>
              <li><Link href="/handouts" className="hover:text-[#14B8A6]">VU Handouts</Link></li>
              <li><Link href="/pastpapers" className="hover:text-[#F27D26]">Past Papers</Link></li>
              <li><Link href="/quizzes" className="hover:text-[#F59E0B]">Practice Quizzes</Link></li>
              <li><Link href="#saas" className="hover:text-zinc-900">SaaS Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm">Company</h3>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><Link href="#" className="hover:text-zinc-900">About Us</Link></li>
              <li><Link href="#" className="hover:text-zinc-900">Careers</Link></li>
              <li><Link href="#" className="hover:text-zinc-900">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-sm">System</h3>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><Link href="/admin" className="hover:text-[#F27D26]">Admin Access</Link></li>
              <li><span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500"></div> All systems operational</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-zinc-200 text-sm text-zinc-400 flex justify-between items-center">
          <p>&copy; 2026 Stitch Logic Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-zinc-900">Privacy</Link>
            <Link href="#" className="hover:text-zinc-900">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
