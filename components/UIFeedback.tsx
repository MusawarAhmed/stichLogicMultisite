'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, Info, Loader2 } from 'lucide-react';

// Toast Notifications System
type ToastType = 'success' | 'error' | 'info';

interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

let toastListeners: ((toasts: ToastMessage[]) => void)[] = [];
let toastQueue: ToastMessage[] = [];

export function notify(message: string, type: ToastType = 'info') {
  const newToast: ToastMessage = {
    id: Math.random().toString(36).substring(2, 9),
    message,
    type,
  };
  toastQueue = [...toastQueue, newToast];
  toastListeners.forEach((listener) => listener(toastQueue));

  setTimeout(() => {
    toastQueue = toastQueue.filter((t) => t.id !== newToast.id);
    toastListeners.forEach((listener) => listener(toastQueue));
  }, 3500);
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handleToasts = (updated: ToastMessage[]) => setToasts([...updated]);
    toastListeners.push(handleToasts);
    return () => {
      toastListeners = toastListeners.filter((l) => l !== handleToasts);
    };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg text-xs font-semibold shadow-xl border animate-in slide-in-from-bottom-2 duration-200 ${
            t.type === 'success'
              ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/30'
              : t.type === 'error'
              ? 'bg-rose-950/90 text-rose-300 border-rose-500/30'
              : 'bg-zinc-900/95 text-zinc-200 border-zinc-700/50'
          }`}
        >
          {t.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
          {t.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />}
          {t.type === 'info' && <Info className="w-4 h-4 text-amber-400 shrink-0" />}
          <span className="flex-1">{t.message}</span>
        </div>
      ))}
    </div>
  );
}

// Global Preloader Progress Bar
let preloaderListeners: ((loading: boolean) => void)[] = [];

export function setGlobalLoading(isLoading: boolean) {
  preloaderListeners.forEach((l) => l(isLoading));
}

export function PreloaderBar() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    preloaderListeners.push(setLoading);
    return () => {
      preloaderListeners = preloaderListeners.filter((l) => l !== setLoading);
    };
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-zinc-800 overflow-hidden">
      <div className="h-full bg-[#F27D26] animate-pulse w-full"></div>
    </div>
  );
}

// Reusable Action Button Component
interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'purple' | 'teal' | 'danger';
  loading?: boolean;
  children: React.ReactNode;
}

export function ActionButton({
  variant = 'primary',
  loading = false,
  children,
  className = '',
  disabled,
  ...props
}: ActionButtonProps) {
  const variantStyles = {
    primary: 'bg-[#F27D26] hover:bg-[#d96a1e] text-black font-semibold',
    secondary: 'bg-zinc-800 hover:bg-zinc-700 text-white font-medium border border-zinc-700',
    purple: 'bg-[#A855F7] hover:bg-[#9333EA] text-white font-semibold',
    teal: 'bg-[#14B8A6] hover:bg-[#0D9488] text-black font-semibold',
    danger: 'bg-rose-600 hover:bg-rose-700 text-white font-semibold',
  };

  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 px-3.5 py-2 text-xs rounded transition-all duration-150 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" /> : null}
      {children}
    </button>
  );
}
