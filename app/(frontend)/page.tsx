import Link from 'next/link';

export default function FrontendHome() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            Stitch Logic Engine v2 is Live
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 mb-8 leading-tight">
            The Digital Architecture <br className="hidden md:block"/>
            for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F27D26] to-[#A855F7]">Modern Business</span>.
          </h1>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            A massive, all-in-one platform seamlessly integrating e-commerce, education, and SaaS controls. Build faster, scale infinitely.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/admin" className="px-8 py-4 bg-zinc-900 text-white rounded-lg font-medium hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-200">
              Enter Admin Portal
            </Link>
            <Link href="#modules" className="px-8 py-4 bg-white border border-zinc-200 text-zinc-900 rounded-lg font-medium hover:bg-zinc-50 transition-colors">
              Explore Modules
            </Link>
          </div>
        </div>
      </section>

      {/* Modules Grid Section */}
      <section id="modules" className="py-24 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">One Unified Ecosystem</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto">Everything you need to run a digital empire, orchestrated through a single seamless architecture.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Commerce */}
            <div id="commerce" className="bg-white p-10 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">E-Commerce Hub</h3>
              <p className="text-zinc-500 mb-6 line-clamp-3">Robust cart architecture featuring backend guest session handling and data synchronization pipelines to merge guest carts with authenticated users.</p>
              <Link href="/admin/ecommerce" className="text-[#F27D26] font-medium inline-flex items-center hover:underline">
                View in Admin &rarr;
              </Link>
            </div>

            {/* Education */}
            <div id="learning" className="bg-white p-10 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Education & LMS</h3>
              <p className="text-zinc-500 mb-6 line-clamp-3">High-performance Learning Management System and blog utilizing server-side rendering for optimal speed and SEO.</p>
              <Link href="/admin/education" className="text-[#A855F7] font-medium inline-flex items-center hover:underline">
                View in Admin &rarr;
              </Link>
            </div>

            {/* SaaS Dashboard */}
            <div id="saas" className="bg-white p-10 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">SaaS Controls</h3>
              <p className="text-zinc-500 mb-6 line-clamp-3">A client portal with dynamic routing for granular admin controls and powerful telemetry visualization.</p>
              <Link href="/admin/dashboard" className="text-[#60A5FA] font-medium inline-flex items-center hover:underline">
                View in Admin &rarr;
              </Link>
            </div>

            {/* Promo */}
            <div id="promo" className="bg-white p-10 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Conversion Engine</h3>
              <p className="text-zinc-500 mb-6 line-clamp-3">Fast, conversion-focused promotional landing pages designed to acquire and onboard users instantly.</p>
              <Link href="/admin/promo" className="text-[#EAB308] font-medium inline-flex items-center hover:underline">
                View in Admin &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
