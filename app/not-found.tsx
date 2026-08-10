import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 text-slate-900 dark:bg-[#0A0A0B] dark:text-white text-center">
      <h1 className="text-4xl font-bold mb-2">404 - Page Not Found</h1>
      <p className="text-sm text-slate-500 dark:text-[#888] mb-6">The page you requested does not exist.</p>
      <Link
        href="/"
        className="px-5 py-2.5 bg-[#F27D26] text-black font-semibold rounded text-xs hover:bg-[#d96a1e] transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}
