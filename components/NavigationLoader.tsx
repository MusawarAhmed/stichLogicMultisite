'use client';

import React, { useEffect, useState, useRef, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

function NavigationLoaderInternal() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const finishTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Complete the progress bar when the route completes changing
  useEffect(() => {
    if (visible) {
      setProgress(100);
      finishTimerRef.current = setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 300);
    }

    return () => {
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    };
  }, [pathname, searchParams]);

  // Start progress bar
  const startProgress = () => {
    if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    if (timerRef.current) clearInterval(timerRef.current);

    setVisible(true);
    setProgress(15);

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 90;
        }
        // Ease increments
        const step = Math.max(1, (90 - prev) * 0.15);
        return prev + step;
      });
    }, 120);
  };

  // Intercept all internal navigation link clicks for instant loader feedback
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      const targetAttr = target.getAttribute('target');

      // Ignore anchor jumps on same page, external links, download links, or new tab links
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        targetAttr === '_blank' ||
        target.hasAttribute('download')
      ) {
        return;
      }

      // Check if it's an internal link
      const isInternal = href.startsWith('/') || href.startsWith(window.location.origin);
      if (isInternal) {
        const nextUrl = new URL(href, window.location.origin);
        // If navigating to the exact same URL + hash, don't show loader
        if (nextUrl.pathname === window.location.pathname && nextUrl.search === window.location.search) {
          return;
        }
        startProgress();
      }
    };

    const handleCustomGlobalStart = () => startProgress();
    const handleCustomGlobalEnd = () => {
      setProgress(100);
      setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 300);
    };

    window.addEventListener('stitch-loading-start', handleCustomGlobalStart);
    window.addEventListener('stitch-loading-stop', handleCustomGlobalEnd);
    document.addEventListener('click', handleLinkClick, true);

    return () => {
      window.removeEventListener('stitch-loading-start', handleCustomGlobalStart);
      window.removeEventListener('stitch-loading-stop', handleCustomGlobalEnd);
      document.removeEventListener('click', handleLinkClick, true);
      if (timerRef.current) clearInterval(timerRef.current);
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
    };
  }, []);

  if (!visible && progress === 0) return null;

  return (
    <div
      tabIndex={-1}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[99999] pointer-events-none transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className="h-[3px] bg-gradient-to-r from-[#263EF6] via-[#A0FF00] to-[#00FFA0] shadow-[0_0_12px_#263EF6,0_0_5px_#A0FF00] transition-all ease-out"
        style={{
          width: `${progress}%`,
          transitionDuration: progress === 100 ? '200ms' : '150ms',
        }}
      />
    </div>
  );
}

export default function NavigationLoader() {
  return (
    <Suspense fallback={null}>
      <NavigationLoaderInternal />
    </Suspense>
  );
}
