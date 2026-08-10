'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { dbGetMaterials } from '@/lib/db';
import { Search, FileText, Download } from 'lucide-react';

export default function HandoutsDirectoryPage() {
  const [materials, setMaterials] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await dbGetMaterials();
      setMaterials(data);
      setLoading(false);
    }
    load();
  }, []);

  // Group materials by course prefix for better organization (e.g., CS, MGT, ENG)
  const filteredMaterials = materials.filter(m => 
    m.course_code.toLowerCase().includes(search.toLowerCase()) || 
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  const groupedMaterials = filteredMaterials.reduce((acc: any, mat: any) => {
    const prefix = mat.course_code.replace(/[0-9]/g, '');
    if (!acc[prefix]) acc[prefix] = [];
    acc[prefix].push(mat);
    return acc;
  }, {});

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* HEADER SECTION */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            Virtual University Handouts <span className="text-[#14B8A6]">PDF</span>
          </h1>
          <p className="text-lg text-slate-600">
            Download the latest, high-quality Virtual University handouts for all your courses. Choose your subject below to start downloading.
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="max-w-xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400 group-focus-within:text-[#14B8A6] transition-colors" />
          </div>
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by course code (e.g. CS101, MGT211)..." 
            className="block w-full pl-11 pr-4 py-4 border border-slate-200 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-[#14B8A6] focus:border-[#14B8A6] transition-all outline-none"
          />
        </div>

        {/* LOADING STATE */}
        {loading && <div className="text-center text-slate-500 py-12">Loading handouts database...</div>}

        {/* CATEGORIZED GRID */}
        {!loading && (
          <div className="space-y-12">
            {Object.keys(groupedMaterials).length === 0 && (
              <div className="text-center text-slate-500 py-12">No handouts found matching your search.</div>
            )}
            
            {Object.entries(groupedMaterials).map(([prefix, mats]: [string, any]) => (
              <section key={prefix} className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200 pb-2">
                  <FileText className="text-[#14B8A6] w-6 h-6" />
                  {prefix} Department Handouts
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mats.map((mat: any) => (
                    <Link 
                      href={`/handouts/${mat.course_code.toLowerCase()}`} 
                      key={mat.id}
                      className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-[#14B8A6] transition-all group flex flex-col justify-between h-full"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <span className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-bold rounded-md font-mono">
                            {mat.course_code}
                          </span>
                          <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                            {mat.file_type}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#14B8A6] transition-colors line-clamp-2">
                          {mat.title}
                        </h3>
                        <p className="text-sm text-slate-500 mt-2">
                          Official Virtual University updated handout book for {mat.course_code}.
                        </p>
                      </div>
                      
                      <div className="mt-6 flex items-center text-sm font-semibold text-[#14B8A6]">
                        View & Download <Download className="w-4 h-4 ml-2 group-hover:translate-y-0.5 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
