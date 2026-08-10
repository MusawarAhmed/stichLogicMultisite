'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const fillCredentials = (role: 'admin' | 'student' | 'user') => {
    if (role === 'admin') {
      setEmail('admin@stitchlogic.com');
      setPassword('admin123');
    } else if (role === 'student') {
      setEmail('student@example.com');
      setPassword('student123');
    } else {
      setEmail('user@example.com');
      setPassword('user123');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Set a mock user in localStorage for the layout to pick up
    const mockUser = {
      name: email === 'admin@stitchlogic.com' ? 'Admin' : email.split('@')[0],
      email: email,
      avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=F27D26&color=fff`
    };
    localStorage.setItem('currentUser', JSON.stringify(mockUser));
    
    // Dispatch a custom event to notify other components (like layout) that login happened
    window.dispatchEvent(new Event('auth-change'));

    if (email === 'admin@stitchlogic.com') {
      router.push('/admin');
    } else {
      router.push('/learning');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl border border-zinc-200 shadow-sm">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-zinc-900">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-zinc-600">
            Or{' '}
            <Link href="/" className="font-medium text-[#F27D26] hover:text-[#d96a1e]">
              return to home
            </Link>
          </p>
        </div>
        
        <div className="space-y-4">
          <div className="text-sm text-zinc-500 text-center mb-4">
            Select a role to auto-fill credentials for demo purposes
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <button 
              onClick={() => fillCredentials('admin')}
              className="flex justify-center py-2 px-4 border border-zinc-300 rounded-md shadow-sm text-sm font-medium text-zinc-700 bg-white hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F27D26]">
              Admin
            </button>
            <button 
              onClick={() => fillCredentials('student')}
              className="flex justify-center py-2 px-4 border border-zinc-300 rounded-md shadow-sm text-sm font-medium text-zinc-700 bg-white hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F27D26]">
              Student
            </button>
            <button 
              onClick={() => fillCredentials('user')}
              className="flex justify-center py-2 px-4 border border-zinc-300 rounded-md shadow-sm text-sm font-medium text-zinc-700 bg-white hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F27D26]">
              User
            </button>
          </div>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <input type="hidden" name="remember" defaultValue="true" />
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-zinc-300 placeholder-zinc-500 text-zinc-900 rounded-t-md focus:outline-none focus:ring-[#F27D26] focus:border-[#F27D26] focus:z-10 sm:text-sm"
                placeholder="Email address"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-zinc-300 placeholder-zinc-500 text-zinc-900 rounded-b-md focus:outline-none focus:ring-[#F27D26] focus:border-[#F27D26] focus:z-10 sm:text-sm"
                placeholder="Password"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-[#F27D26] focus:ring-[#F27D26] border-zinc-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-zinc-900">
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-[#F27D26] hover:text-[#d96a1e]">
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-zinc-900 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-900"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
