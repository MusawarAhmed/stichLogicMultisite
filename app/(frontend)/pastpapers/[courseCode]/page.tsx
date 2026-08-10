'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { dbGetPastPapers, dbGetMaterials } from '@/lib/db';
import { ArrowLeft, Download, FileText, CheckCircle, ExternalLink, Archive, LayoutDashboard, Clock } from 'lucide-react';

function PastPaperContent() {
  const params = useParams();
  const currentCode = (params.courseCode as string).toUpperCase();
  
  const [pastPaper, setPastPaper] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [relatedHandout, setRelatedHandout] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get('tab') || 'midterm') as 'midterm' | 'final' | 'current-mid' | 'current-final' | 'other';
  const [activeTab, setActiveTab] = useState<'midterm' | 'final' | 'current-mid' | 'current-final' | 'other'>(initialTab);

  useEffect(() => {
    async function load() {
      const [pastPapers, materials] = await Promise.all([dbGetPastPapers(), dbGetMaterials()]);
      const found = pastPapers.find((p: any) => p.course_code === currentCode);
      setPastPaper(found);
      
      const hFound = materials.find((m: any) => m.course_code === currentCode);
      setRelatedHandout(hFound);
      
      if (found) {
        // Recommendations logic
        const prefix = currentCode.replace(/[0-9]/g, '');
        const related = pastPapers.filter((p: any) => p.course_code !== currentCode && p.course_code.startsWith(prefix));
        setRecommendations(related.slice(0, 4));
      }
      setLoading(false);
    }
    load();
  }, [currentCode]);

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center text-slate-500">Loading {currentCode} Past Papers...</div>;
  }

  if (!pastPaper) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
        <h1 className="text-3xl font-bold">Past Papers Not Found</h1>
        <p className="text-slate-500">We couldn't find any past papers for {currentCode}.</p>
        <Link href="/pastpapers" className="text-[#F27D26] font-semibold hover:underline">
          &larr; Back to all past papers
        </Link>
      </div>
    );
  }

  // Categorize links based on heuristics
  const midterms = pastPaper.links?.filter((l: any) => l.title.toLowerCase().includes('mid') || l.title.toLowerCase().includes('midterm')) || [];
  const finalterms = pastPaper.links?.filter((l: any) => l.title.toLowerCase().includes('final') || l.title.toLowerCase().includes('mega')) || [];
  const others = pastPaper.links?.filter((l: any) => !midterms.includes(l) && !finalterms.includes(l)) || [];

  const currentMidterms = pastPaper.current_papers?.filter((p: any) => p.term === 'midterm') || [];
  const currentFinals = pastPaper.current_papers?.filter((p: any) => p.term === 'final') || [];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* HERO SECTION */}
      <div className="bg-white border-b border-slate-200 py-12 px-6">
        <div className="max-w-5xl mx-auto space-y-6">
          <Link href="/pastpapers" className="text-sm font-semibold text-[#F27D26] flex items-center gap-1 hover:underline w-fit">
            <ArrowLeft className="w-4 h-4" /> Back to Directory
          </Link>
          
          <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between">
            <div className="space-y-4 max-w-2xl">
              <div className="flex gap-2 items-center">
                <span className="px-3 py-1 bg-orange-50 text-orange-700 text-sm font-bold rounded-md font-mono">
                  {pastPaper.course_code}
                </span>
                <span className="text-xs uppercase font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">
                  Past Papers Archive
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                {pastPaper.title}
              </h1>
              <p className="text-lg text-slate-600">
                Download the complete solved past papers, Moaaz, and Waqar Siddhu files for Virtual University {pastPaper.course_code}.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* REVERSED LAYOUT GRID */}
      <div className="max-w-5xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* SIDEBAR: LEFT SIDE (REVERSED) */}
        <div className="space-y-6 order-2 md:order-1">
          <h3 className="text-xl font-bold text-slate-900">Related Past Papers</h3>
          <div className="space-y-4">
            {recommendations.map((rec: any) => (
              <Link 
                href={`/pastpapers/${rec.course_code.toLowerCase()}`}
                key={rec.id}
                className="block bg-white p-4 rounded-xl border border-slate-200 hover:border-[#F27D26] hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-slate-100 p-3 rounded-lg group-hover:bg-orange-50 transition-colors">
                    <Archive className="w-5 h-5 text-slate-500 group-hover:text-[#F27D26]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-[#F27D26]">{rec.course_code}</h4>
                    <p className="text-xs text-slate-500 line-clamp-1">{rec.title}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="bg-zinc-900 rounded-xl p-6 text-white mt-8 space-y-4">
            <h4 className="font-bold flex items-center gap-2"><FileText className="w-5 h-5 text-[#14B8A6]"/> Need the Handout?</h4>
            <p className="text-sm text-zinc-400">Past papers are great, but don't forget to study the official handout for a complete preparation.</p>
            {relatedHandout ? (
              <Link href={`/handouts/${relatedHandout.course_code.toLowerCase()}`} className="flex items-center justify-center gap-2 w-full bg-[#14B8A6] text-white font-bold py-2 rounded-lg hover:bg-teal-600 transition-colors text-sm">
                Get {relatedHandout.course_code} Handout <ExternalLink className="w-4 h-4" />
              </Link>
            ) : (
              <Link href="/handouts" className="flex items-center justify-center gap-2 w-full bg-white text-zinc-900 font-bold py-2 rounded-lg hover:bg-zinc-200 transition-colors text-sm">
                Browse Handouts <ExternalLink className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {/* MAIN CONTENT / TABS AREA (RIGHT SIDE) */}
        <div className="md:col-span-2 space-y-8 order-1 md:order-2">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            
            {/* TABS HEADER */}
            <div className="flex border-b border-slate-200 bg-slate-50 flex-wrap">
              <button
                onClick={() => setActiveTab('midterm')}
                className={`px-4 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                  activeTab === 'midterm' ? 'bg-white text-[#F27D26] border-b-2 border-[#F27D26]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" /> Midterm
                <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full text-xs">{midterms.length}</span>
              </button>
              <button
                onClick={() => setActiveTab('final')}
                className={`px-4 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                  activeTab === 'final' ? 'bg-white text-[#F27D26] border-b-2 border-[#F27D26]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <CheckCircle className="w-4 h-4" /> Final Term
                <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full text-xs">{finalterms.length}</span>
              </button>
              <button
                onClick={() => setActiveTab('current-mid')}
                className={`px-4 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                  activeTab === 'current-mid' ? 'bg-white text-[#F27D26] border-b-2 border-[#F27D26]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Clock className="w-4 h-4" /> Current Midterm
                <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full text-xs">{currentMidterms.length}</span>
              </button>
              <button
                onClick={() => setActiveTab('current-final')}
                className={`px-4 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                  activeTab === 'current-final' ? 'bg-white text-[#F27D26] border-b-2 border-[#F27D26]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Clock className="w-4 h-4" /> Current Final
                <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full text-xs">{currentFinals.length}</span>
              </button>
              <button
                onClick={() => setActiveTab('other')}
                className={`px-4 py-4 text-sm font-bold flex items-center justify-center gap-2 transition-colors ${
                  activeTab === 'other' ? 'bg-white text-[#F27D26] border-b-2 border-[#F27D26]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Archive className="w-4 h-4" /> Others
                <span className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full text-xs">{others.length}</span>
              </button>
            </div>

            {/* TAB CONTENT */}
            <div className="p-8 space-y-6 min-h-[300px]">
              {activeTab === 'midterm' && (
                <div className="space-y-4 animate-in fade-in">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Midterm Preparation Files</h3>
                  {midterms.length > 0 ? midterms.map((link: any, idx: number) => (
                    <a 
                      key={idx} 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-orange-400 hover:shadow-md transition-all group bg-white"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                          <FileText className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-slate-800 group-hover:text-orange-600 transition-colors">{link.title}</span>
                      </div>
                      <Download className="w-5 h-5 text-slate-400 group-hover:text-orange-500 shrink-0" />
                    </a>
                  )) : (
                    <p className="text-slate-500 text-center py-8">No midterm specific files identified.</p>
                  )}
                </div>
              )}

              {activeTab === 'final' && (
                <div className="space-y-4 animate-in fade-in">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Final Term Mega Files</h3>
                  {finalterms.length > 0 ? finalterms.map((link: any, idx: number) => (
                    <a 
                      key={idx} 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-orange-400 hover:shadow-md transition-all group bg-white"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                          <CheckCircle className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-slate-800 group-hover:text-orange-600 transition-colors">{link.title}</span>
                      </div>
                      <Download className="w-5 h-5 text-slate-400 group-hover:text-orange-500 shrink-0" />
                    </a>
                  )) : (
                    <p className="text-slate-500 text-center py-8">No final term specific files identified.</p>
                  )}
                </div>
              )}

              {activeTab === 'other' && (
                <div className="space-y-4 animate-in fade-in">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">General Study Material</h3>
                  {others.length > 0 ? others.map((link: any, idx: number) => (
                    <a 
                      key={idx} 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-orange-400 hover:shadow-md transition-all group bg-white"
                    >
                      <div className="flex items-center gap-3">
                        <div className="bg-slate-100 p-2 rounded-lg text-slate-600">
                          <Archive className="w-5 h-5" />
                        </div>
                        <span className="font-semibold text-slate-800 group-hover:text-orange-600 transition-colors">{link.title}</span>
                      </div>
                      <Download className="w-5 h-5 text-slate-400 group-hover:text-orange-500 shrink-0" />
                    </a>
                  )) : (
                    <p className="text-slate-500 text-center py-8">All files have been categorized as Midterm or Final term.</p>
                  )}
                </div>
              )}

              {activeTab === 'current-mid' && (
                <div className="space-y-6 animate-in fade-in">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Current Midterm Papers</h3>
                  {currentMidterms.length > 0 ? currentMidterms.map((paper: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
                      <div className="bg-slate-200/50 px-6 py-3 font-bold text-slate-700 text-sm border-b border-slate-200">
                        {paper.date}
                      </div>
                      <div className="p-6 whitespace-pre-wrap text-sm text-slate-700 font-medium leading-relaxed">
                        {paper.content}
                      </div>
                    </div>
                  )) : (
                    <p className="text-slate-500 text-center py-8">No current midterm submissions available.</p>
                  )}
                </div>
              )}

              {activeTab === 'current-final' && (
                <div className="space-y-6 animate-in fade-in">
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Current Final Term Papers</h3>
                  {currentFinals.length > 0 ? currentFinals.map((paper: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
                      <div className="bg-slate-200/50 px-6 py-3 font-bold text-slate-700 text-sm border-b border-slate-200">
                        {paper.date}
                      </div>
                      <div className="p-6 whitespace-pre-wrap text-sm text-slate-700 font-medium leading-relaxed">
                        {paper.content}
                      </div>
                    </div>
                  )) : (
                    <p className="text-slate-500 text-center py-8">No current final term submissions available.</p>
                  )}
                </div>
              )}
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}

export default function PastPaperInnerPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-500">Loading Detail View...</div>}>
      <PastPaperContent />
    </Suspense>
  );
}
