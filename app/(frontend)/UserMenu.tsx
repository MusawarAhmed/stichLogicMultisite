'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LogOut } from 'lucide-react';

export default function UserMenu() {
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const checkAuth = () => {
      const user = localStorage.getItem('currentUser');
      setCurrentUser(user ? JSON.parse(user) : null);
    };
    checkAuth();
    window.addEventListener('auth-change', checkAuth);
    return () => window.removeEventListener('auth-change', checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    window.dispatchEvent(new Event('auth-change'));
  };

  if (currentUser) {
    return (
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-full shadow-sm">
          <img src={currentUser.avatar} alt="Profile" className="w-6 h-6 rounded-full" />
          <span className="text-sm font-semibold text-zinc-700 capitalize">{currentUser.name}</span>
        </div>
        <button onClick={handleLogout} className="text-zinc-400 hover:text-rose-500 transition-colors" title="Logout">
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <>
      <Link href="/login" className="text-sm font-medium hover:text-[#F27D26] transition-colors">Login</Link>
      <Link href="#commerce" className="px-4 py-2 bg-zinc-900 text-white text-sm font-medium rounded-md hover:bg-zinc-800 transition-colors">Get Started</Link>
    </>
  );
}
