'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { dbGetQuizQuestions } from '@/lib/db';
import { BrainCircuit, BookOpen, ArrowRight } from 'lucide-react';

export default function QuizLandingPage() {
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const data = await dbGetQuizQuestions();
      setQuizzes(data);
      setLoading(false);
    }
    load();
  }, []);

  const uniqueSubjects = Array.from(new Set(quizzes.map(q => q.courseCode)));

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-amber-100 text-amber-600 rounded-2xl mb-2">
            <BrainCircuit className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            Practice Quizzes
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Test your knowledge with auto-generated and imported multiple-choice questions for your courses. Select a subject below to configure your exam.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center p-12 text-slate-400">Loading subjects...</div>
        ) : uniqueSubjects.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 shadow-sm">
            <BookOpen className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">No Quizzes Available</h3>
            <p>Admin needs to import some quizzes first.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {uniqueSubjects.map((subject) => {
              const count = quizzes.filter(q => q.courseCode === subject).length;
              return (
                <Link key={subject} href={`/quizzes/${subject}`}>
                  <div className="group bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-amber-400/50 transition-all active:scale-[0.98]">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-mono font-bold rounded-full">
                        {count} Qs
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold font-mono text-slate-900 group-hover:text-amber-600 transition-colors">
                      {subject}
                    </h3>
                    <p className="text-sm text-slate-500 mt-2 flex items-center gap-1">
                      Configure & Start Quiz <ArrowRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
