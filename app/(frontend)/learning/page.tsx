'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { 
  BookOpen, GraduationCap, CheckCircle2, AlertCircle, Clock, FileText, ArrowRight, RefreshCw, Award, Eye
} from 'lucide-react';
import { dbGetQuizQuestions, dbGetMaterials } from '@/lib/db';
import { ActionButton, notify, setGlobalLoading } from '@/components/UIFeedback';

const PERFORMANCE_DATA = [
  { subject: 'CS611 Arch', score: 88, average: 72 },
  { subject: 'CS501 Adv', score: 94, average: 76 },
  { subject: 'MTH302 Stats', score: 82, average: 80 },
  { subject: 'CS401 Graphics', score: 90, average: 68 }
];

export default function LearningDashboard() {
  const [activeTab, setActiveTab] = useState<'prepare' | 'performance'>('prepare');

  // Dynamic Subjects State
  const [availableSubjects, setAvailableSubjects] = useState<{code: string, count: number}[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);

  useEffect(() => {
    loadStudyMaterials();
    loadSubjects();
  }, []);

  const loadSubjects = async () => {
    const data = await dbGetQuizQuestions();
    const subjectCounts: Record<string, number> = {};
    data.forEach((q: any) => {
      subjectCounts[q.courseCode] = (subjectCounts[q.courseCode] || 0) + 1;
    });
    setAvailableSubjects(Object.entries(subjectCounts).map(([code, count]) => ({ code, count })));
  };

  const loadStudyMaterials = async () => {
    const data = await dbGetMaterials();
    setMaterials(data);
  };

  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* HEADER HERO */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-800 to-black text-white p-8 rounded-2xl shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6 border border-zinc-800">
        <div>
          <span className="px-3 py-1 bg-[#F27D26]/20 text-[#F27D26] border border-[#F27D26]/30 text-xs font-mono font-bold rounded-full uppercase tracking-wider">
            VIRTUAL UNIVERSITY PREP HUB
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3">
            VU Solved MCQs & Handout Study Portal
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1 max-w-2xl">
            1-Click Interactive MCQ Quizzes, Midterm/Final Handouts, and Realtime Score Analytics.
          </p>
        </div>

        <div className="flex gap-3 shrink-0">
          <Link href="/quizzes">
            <ActionButton variant="primary">
              <GraduationCap className="w-4 h-4" />
              Practice Quizzes Hub
            </ActionButton>
          </Link>
        </div>
      </div>

      {/* NAVIGATION TABS */}
      <div className="border-b border-zinc-200 flex gap-6 text-sm font-semibold">
        <button
          onClick={() => setActiveTab('prepare')}
          className={`pb-3 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'prepare' ? 'border-[#F27D26] text-[#F27D26]' : 'border-transparent text-zinc-500 hover:text-zinc-900'
          }`}
        >
          Study Hub
        </button>
        <button
          onClick={() => setActiveTab('performance')}
          className={`pb-3 border-b-2 transition-colors cursor-pointer ${
            activeTab === 'performance' ? 'border-[#F27D26] text-[#F27D26]' : 'border-transparent text-zinc-500 hover:text-zinc-900'
          }`}
        >
          Score Analytics
        </button>
      </div>

      {/* TAB 1: STUDY HANDOUTS */}
      {activeTab === 'prepare' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {availableSubjects.map((sub, idx) => {
              const colors = [
                { color: 'text-purple-600', bg: 'bg-purple-100' },
                { color: 'text-blue-600', bg: 'bg-blue-100' },
                { color: 'text-amber-600', bg: 'bg-amber-100' },
                { color: 'text-emerald-600', bg: 'bg-emerald-100' }
              ];
              const theme = colors[idx % colors.length];
              return (
                <div key={sub.code} className="bg-white border border-zinc-200 rounded-xl p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                  <div>
                    <div className={`w-12 h-12 rounded-lg ${theme.bg} ${theme.color} flex items-center justify-center font-bold text-lg mb-4`}>
                      {sub.code}
                    </div>
                    <h3 className="font-bold text-base text-zinc-900">{sub.code} Practice</h3>
                    <p className="text-xs text-zinc-500 mt-1 mb-4">{sub.count} Solved Question Bank Modules</p>
                  </div>
                  <Link
                    href={`/quizzes/${sub.code}`}
                    className="w-full py-2 bg-zinc-900 text-white rounded-md text-xs font-semibold hover:bg-zinc-800 transition-colors active:scale-95 cursor-pointer text-center block"
                  >
                    Start {sub.code} Practice
                  </Link>
                </div>
              );
            })}
            {availableSubjects.length === 0 && (
              <div className="col-span-full p-8 text-center text-zinc-500 border border-dashed border-zinc-300 rounded-xl">
                No subjects available yet. Quizzes need to be imported by the admin.
              </div>
            )}
          </div>

          <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-xs">
            <h3 className="font-bold text-base text-zinc-900 mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#F27D26]" />
              <span>Available Solved Handouts & PDFs</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {materials.map((mat) => (
                <div key={mat.id} className="p-4 border border-zinc-200 rounded-lg hover:border-[#F27D26] transition-colors flex justify-between items-center bg-zinc-50/50">
                  <div>
                    <span className="px-2 py-0.5 text-[10px] font-bold uppercase bg-teal-100 text-teal-800 rounded font-mono">
                      {mat.course_code}
                    </span>
                    <h4 className="font-semibold text-sm text-zinc-900 mt-1">{mat.title}</h4>
                    <p className="text-xs text-zinc-500">{mat.file_type.toUpperCase()} Handout</p>
                  </div>
                  <Link
                    href={`/handouts/${mat.course_code.toLowerCase()}`}
                    className="p-2 text-[#F27D26] hover:bg-[#F27D26]/10 rounded transition-colors"
                    title="View Handout"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}



      {/* TAB 3: SCORE ANALYTICS */}
      {activeTab === 'performance' && (
        <div className="bg-white border border-zinc-200 rounded-xl p-6 shadow-xs">
          <h3 className="text-lg font-bold text-zinc-900 mb-6">Subject Performance vs Class Average</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PERFORMANCE_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="subject" tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" name="Your Score" fill="#F27D26" radius={[4, 4, 0, 0]} />
                <Bar dataKey="average" name="Class Average" fill="#E5E7EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}


    </div>
  );
}
