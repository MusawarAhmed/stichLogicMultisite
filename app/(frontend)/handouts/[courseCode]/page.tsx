'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { dbGetMaterials, dbGetPastPapers } from '@/lib/db';
import { ArrowLeft, Download, FileText, CheckCircle, ExternalLink, Archive } from 'lucide-react';

export default function HandoutInnerPage() {
  const params = useParams();
  const currentCode = (params.courseCode as string).toUpperCase();
  
  const [material, setMaterial] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [allOtherHandouts, setAllOtherHandouts] = useState<any[]>([]);
  const [displayedSuggestionsCount, setDisplayedSuggestionsCount] = useState(6);
  const [coursePastPapers, setCoursePastPapers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [materials, pastPapers] = await Promise.all([dbGetMaterials(), dbGetPastPapers()]);
      const found = materials.find((m: any) => m.course_code === currentCode);
      setMaterial(found);
      
      const ppFound = pastPapers.filter((p: any) => p.course_code === currentCode);
      setCoursePastPapers(ppFound);
      
      if (found) {
        // Recommendations logic
        const prefix = currentCode.replace(/[0-9]/g, '');
        const related = materials.filter((m: any) => m.course_code !== currentCode && m.course_code.startsWith(prefix));
        const others = materials.filter((m: any) => m.course_code !== currentCode && !m.course_code.startsWith(prefix));
        
        setRecommendations(related.slice(0, 4)); // Show up to 4 in sidebar
        setAllOtherHandouts(others.sort(() => 0.5 - Math.random())); // Shuffle and store all
      }
      setLoading(false);
    }
    load();
  }, [currentCode]);

  if (loading) {
    return <div className="min-h-[60vh] flex items-center justify-center text-slate-500">Loading {currentCode} Handouts...</div>;
  }

  if (!material) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
        <h1 className="text-3xl font-bold">Handout Not Found</h1>
        <p className="text-slate-500">We couldn't find the handout for {currentCode}. It might not be uploaded yet.</p>
        <Link href="/handouts" className="text-[#14B8A6] font-semibold hover:underline">
          &larr; Back to all handouts
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* HERO SECTION */}
      <div className="bg-white border-b border-slate-200 py-12 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <Link href="/handouts" className="text-sm font-semibold text-[#14B8A6] flex items-center gap-1 hover:underline w-fit">
            <ArrowLeft className="w-4 h-4" /> Back to Directory
          </Link>
          
          <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between">
            <div className="space-y-4 max-w-2xl">
              <div className="flex gap-2 items-center">
                <span className="px-3 py-1 bg-teal-50 text-teal-700 text-sm font-bold rounded-md font-mono">
                  {material.course_code}
                </span>
                <span className="text-xs uppercase font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">
                  {material.file_type} Document
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                {material.title}
              </h1>
              <p className="text-lg text-slate-600">
                Download the complete, officially updated PDF handout book for Virtual University {material.course_code} course. Essential for your midterm and final term preparation.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* MAIN CONTENT / BLOG AREA */}
        <div className="md:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">Download Information</h2>
            
            <div className="space-y-4 text-slate-700">
              <p>
                You are about to download the official Virtual University handout for <strong>{material.course_code} - {material.title}</strong>. 
                This document contains all the necessary lessons, diagrams, and text required to pass your examinations with flying colors.
              </p>
              <ul className="space-y-3 mt-4">
                <li className="flex items-center gap-3">
                  <CheckCircle className="text-emerald-500 w-5 h-5" /> 
                  <span>High-Quality PDF Format</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="text-emerald-500 w-5 h-5" /> 
                  <span>Updated for the 2026 Curriculum</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="text-emerald-500 w-5 h-5" /> 
                  <span>Direct Download Link (No redirect loops)</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <a 
                href={material.file_id} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full md:w-auto bg-[#14B8A6] hover:bg-teal-600 text-white text-lg font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <Download className="w-6 h-6" />
                Download PDF Now
              </a>
              <p className="text-xs text-center text-slate-400 mt-3">
                File is securely hosted on Google Drive.
              </p>
            </div>
          </div>
          
          {/* PAST PAPERS SECTION */}
          {coursePastPapers.length > 0 && (
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                  <Archive className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Past Papers & Solved Files</h2>
              </div>
              
              <div className="space-y-6">
                {coursePastPapers.map(pp => (
                  <div key={pp.id} className="space-y-3">
                    <h3 className="font-bold text-lg text-slate-800">{pp.title}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {pp.links?.map((link: any, idx: number) => (
                        <a 
                          key={idx} 
                          href={link.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:border-orange-400 hover:shadow-md transition-all group"
                        >
                          <span className="text-sm font-medium text-slate-700 group-hover:text-orange-600 truncate mr-2">{link.title}</span>
                          <Download className="w-4 h-4 text-slate-400 group-hover:text-orange-500 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SEO Content Block */}
          <div className="prose prose-slate max-w-none text-slate-600">
            <h3>Why you need {material.course_code} Handouts</h3>
            <p>
              Virtual University relies heavily on the provided handouts. Over 80% of your midterm and final term exams are derived directly from the text within these pages. Skipping the handout and relying solely on video lectures can leave gaps in your objective (MCQ) preparation.
            </p>
            <h3>How to study effectively</h3>
            <p>
              We recommend downloading the PDF and either printing it or using a PDF reader that allows highlighting. Highlight key definitions, dates, and formulas. Correlate your reading with the VU video lectures for maximum retention.
            </p>
          </div>
        </div>

        {/* SIDEBAR: RECOMMENDATIONS */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900">Related Handouts</h3>
          <div className="space-y-4">
            {recommendations.map((rec: any) => (
              <Link 
                href={`/handouts/${rec.course_code.toLowerCase()}`}
                key={rec.id}
                className="block bg-white p-4 rounded-xl border border-slate-200 hover:border-[#14B8A6] hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-slate-100 p-3 rounded-lg group-hover:bg-teal-50 transition-colors">
                    <FileText className="w-5 h-5 text-slate-500 group-hover:text-[#14B8A6]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm group-hover:text-[#14B8A6]">{rec.course_code}</h4>
                    <p className="text-xs text-slate-500 line-clamp-1">{rec.title}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="bg-zinc-900 rounded-xl p-6 text-white mt-8 space-y-4">
            <h4 className="font-bold text-[#F27D26]">Need Past Papers?</h4>
            <p className="text-sm text-zinc-400">Join our Past Papers portal to access a massive library of solved Midterm and Final term Mega Files.</p>
            <Link href="/pastpapers" className="flex items-center justify-center gap-2 w-full bg-white text-zinc-900 font-bold py-2 rounded-lg hover:bg-zinc-200 transition-colors text-sm">
              Explore Past Papers <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* MORE SUGGESTIONS GRID (FULL WIDTH BOTTOM) */}
      {allOtherHandouts.length > 0 && (
        <div className="max-w-4xl mx-auto px-6 pb-20">
          <div className="pt-12 border-t border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Explore More Handouts</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {allOtherHandouts.slice(0, displayedSuggestionsCount).map((suggestion: any) => (
                <Link
                  key={suggestion.id}
                  href={`/handouts/${suggestion.course_code.toLowerCase()}`}
                  className="bg-white rounded-xl border border-slate-200 p-5 hover:border-[#F27D26] hover:shadow-lg transition-all group flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className="px-2 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded font-mono group-hover:bg-[#F27D26] group-hover:text-white transition-colors">
                        {suggestion.course_code}
                      </span>
                      <FileText className="w-4 h-4 text-slate-400 group-hover:text-[#F27D26] transition-colors" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm mb-2 line-clamp-2">{suggestion.title}</h4>
                  </div>
                  <div className="text-xs text-[#14B8A6] font-semibold mt-4 flex items-center gap-1 group-hover:gap-2 transition-all">
                    View Document &rarr;
                  </div>
                </Link>
              ))}
            </div>

            {displayedSuggestionsCount < allOtherHandouts.length && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => setDisplayedSuggestionsCount(prev => prev + 6)}
                  className="bg-white text-slate-700 font-semibold py-2.5 px-6 rounded-lg border border-slate-200 hover:border-[#F27D26] hover:text-[#F27D26] hover:shadow-md transition-all active:scale-95 flex items-center gap-2"
                >
                  Load More
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
