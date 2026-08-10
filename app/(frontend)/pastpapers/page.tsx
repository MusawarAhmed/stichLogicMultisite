'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { dbGetPastPapers } from '@/lib/db';
import { Search, Archive, Download } from 'lucide-react';

function PastPapersContent() {
  const [pastPapers, setPastPapers] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const type = searchParams.get('type');

  useEffect(() => {
    async function load() {
      const data = await dbGetPastPapers();
      setPastPapers(data);
      setLoading(false);
    }
    load();
  }, []);

  // Group past papers by course prefix for better organization (e.g., CS, MGT, ENG)
  const filteredPapers = pastPapers.filter(pp => 
    pp.course_code.toLowerCase().includes(search.toLowerCase()) || 
    pp.title.toLowerCase().includes(search.toLowerCase())
  );

  const groupedPapers = filteredPapers.reduce((acc: any, pp: any) => {
    const prefix = pp.course_code.replace(/[0-9]/g, '');
    if (!acc[prefix]) acc[prefix] = [];
    acc[prefix].push(pp);
    return acc;
  }, {});

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* HEADER SECTION */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            {type === 'midterm' && 'VU Midterm Past Papers'}
            {type === 'current-mid' && 'VU Current Midterm Papers'}
            {type === 'finalterm' && 'VU Final Term Past Papers'}
            {type === 'current-final' && 'Current VU Final Term Papers'}
            {!type && 'Virtual University Past Papers'}
          </h1>
          <p className="text-lg text-slate-600">
            {type ? `Explore the best resources for ${type.replace('-', ' ')} preparation.` : 'Access Midterm and Final term solved mega files, Moaaz & Waqar Siddhu papers for all your courses. Choose your subject below to start downloading.'}
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="max-w-xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400 group-focus-within:text-[#F27D26] transition-colors" />
          </div>
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by course code (e.g. CS101, MGT211)..." 
            className="block w-full pl-11 pr-4 py-4 border border-slate-200 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-[#F27D26] focus:border-[#F27D26] transition-all outline-none"
          />
        </div>

        {/* LOADING STATE */}
        {loading && <div className="text-center text-slate-500 py-12">Loading past papers database...</div>}

        {/* CATEGORIZED GRID */}
        {!loading && (
          <div className="space-y-12">
            {Object.keys(groupedPapers).length === 0 && (
              <div className="text-center text-slate-500 py-12">No past papers found matching your search.</div>
            )}
            
            {Object.entries(groupedPapers).map(([prefix, pps]: [string, any]) => (
              <section key={prefix} className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-2">
                  <Archive className="text-[#F27D26] w-6 h-6" />
                  {prefix} Department Past Papers
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pps.map((pp: any) => {
                    let tabQuery = '';
                    if (type === 'current-mid') tabQuery = '?tab=current-mid';
                    else if (type === 'current-final') tabQuery = '?tab=current-final';
                    else if (type === 'midterm') tabQuery = '?tab=midterm';
                    else if (type === 'finalterm') tabQuery = '?tab=final';

                    return (
                      <Link 
                        href={`/pastpapers/${pp.course_code.toLowerCase()}${tabQuery}`} 
                        key={pp.id}
                        className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-[#F27D26] transition-all group flex flex-col justify-between h-full"
                      >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className="px-3 py-1 bg-orange-50 text-orange-700 text-xs font-bold rounded-md font-mono">
                            {pp.course_code}
                          </span>
                          <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                            {pp.links?.length || 0} Files
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#F27D26] transition-colors line-clamp-2">
                          {pp.title}
                        </h3>
                        <p className="text-sm text-slate-500 mt-2">
                          Solved subjective and objective past papers for {pp.course_code}.
                        </p>
                      </div>
                      
                      <div className="mt-6 flex items-center text-sm font-semibold text-[#F27D26]">
                        View Papers <Download className="w-4 h-4 ml-2 group-hover:translate-y-0.5 transition-transform" />
                      </div>
                    </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PastPapersDirectoryPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-slate-500">Loading Directory...</div>}>
      <PastPapersContent />
    </Suspense>
  );
}
