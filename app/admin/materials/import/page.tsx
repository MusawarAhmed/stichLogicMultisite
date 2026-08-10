'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Papa from 'papaparse';
import { ArrowLeft, FileText, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { dbSaveQuizQuestions } from '@/lib/db';
import { ActionButton, notify, setGlobalLoading } from '@/components/UIFeedback';

export default function ImportPage() {
  const [inputText, setInputText] = useState('');
  const [format, setFormat] = useState<'csv' | 'json'>('csv');
  const [quizId, setQuizId] = useState('CS611');
  const [isImporting, setIsImporting] = useState(false);
  const [resultMessage, setResultMessage] = useState('');

  const sampleCSV = `Question,Option A,Option B,Option C,Option D,Correct Option,Explanation
"Which pattern handles asynchronous events in cloud architectures?","Monolith","Event-Driven Architecture","Client-Server","MVC","B","Event-driven decoupling improves scalability."
"What is the average lookup time of a balanced AVL tree?","O(1)","O(N)","O(log N)","O(N^2)","C","AVL trees maintain logarithmic height balance."`;

  const sampleJSON = `[
  {
    "question": "What is the primary benefit of the Repository Pattern?",
    "A": "Faster CSS load",
    "B": "Encapsulates data persistence from business logic",
    "C": "Zero latency",
    "D": "Compiles TypeScript",
    "correct": "B",
    "explanation": "Separates domain logic from database code."
  }
]`;

  const handleImport = async () => {
    if (!quizId.trim()) {
      notify('Please specify a Quiz ID / Course Code (e.g. CS611)', 'error');
      return;
    }
    if (!inputText.trim()) {
      notify('Please paste CSV or JSON data first!', 'error');
      return;
    }

    setIsImporting(true);
    setGlobalLoading(true);
    setResultMessage('');

    try {
      let parsedData: any[] = [];

      if (format === 'json') {
        parsedData = JSON.parse(inputText);
        if (!Array.isArray(parsedData)) {
          throw new Error("JSON must be an array of question objects.");
        }
      } else {
        const result = Papa.parse(inputText, { header: true, skipEmptyLines: true });
        if (result.errors.length > 0) {
          throw new Error("CSV Parsing Error: " + result.errors[0].message);
        }
        parsedData = result.data;
      }

      const questionsToInsert = parsedData.map(item => ({
        quiz_id: quizId.toUpperCase().trim(),
        question_text: item.Question || item.question || item.question_text || '',
        option_a: item['Option A'] || item.option_a || item.A || '',
        option_b: item['Option B'] || item.option_b || item.B || '',
        option_c: item['Option C'] || item.option_c || item.C || '',
        option_d: item['Option D'] || item.option_d || item.D || '',
        correct_answer: (item['Correct Option'] || item.correct_answer || item.correct || '').toUpperCase().trim(),
        explanation: item.Explanation || item.explanation || '',
      }));

      for (const q of questionsToInsert) {
        if (!q.question_text || !q.option_a || !q.option_b || !q.option_c || !q.option_d || !q.correct_answer) {
          throw new Error("Missing required fields in one or more questions.");
        }
        if (!['A', 'B', 'C', 'D'].includes(q.correct_answer)) {
          throw new Error("Correct answer must be A, B, C, or D.");
        }
      }

      await dbSaveQuizQuestions(questionsToInsert);

      const msg = `Successfully imported ${questionsToInsert.length} MCQs into ${quizId.toUpperCase()} with 0ms space compaction!`;
      setResultMessage(msg);
      notify(msg, 'success');
      setInputText('');
    } catch (err: any) {
      setResultMessage('Error: ' + err.message);
      notify(err.message, 'error');
    } finally {
      setIsImporting(false);
      setGlobalLoading(false);
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto w-full space-y-8">
      {/* HEADER */}
      <div className="pb-6 border-b border-slate-200 dark:border-[#2A2A2D]">
        <Link href="/admin/materials" className="text-xs font-mono text-[#F27D26] hover:underline flex items-center gap-1 mb-2">
          <ArrowLeft className="w-3.5 h-3.5" />
          BACK TO MATERIALS
        </Link>
        <h1 className="text-2xl md:text-3xl font-light text-slate-900 dark:text-white">
          Bulk MCQ Importer Engine
        </h1>
        <p className="text-xs font-mono text-slate-500 dark:text-[#888] mt-1">
          FAST PARSING & COMPACT DATABASE PAYLOAD STORAGE
        </p>
      </div>

      <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg p-6 shadow-xs space-y-6">
        <div>
          <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-2 font-bold uppercase">
            Target Course Code / Quiz ID
          </label>
          <input
            type="text"
            value={quizId}
            onChange={(e) => setQuizId(e.target.value)}
            className="w-full max-w-xs bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
            placeholder="CS611"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-2 font-bold uppercase">
            Select Import Format
          </label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#AAA] cursor-pointer">
              <input type="radio" checked={format === 'csv'} onChange={() => setFormat('csv')} className="accent-[#F27D26]" />
              CSV Format
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#AAA] cursor-pointer">
              <input type="radio" checked={format === 'json'} onChange={() => setFormat('json')} className="accent-[#F27D26]" />
              JSON Array Format
            </label>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-mono text-slate-500 dark:text-[#888] font-bold uppercase">
              Paste {format.toUpperCase()} Question Batch Data
            </label>
            <button
              type="button"
              onClick={() => setInputText(format === 'csv' ? sampleCSV : sampleJSON)}
              className="text-xs text-[#F27D26] hover:underline flex items-center gap-1 font-semibold"
            >
              <Sparkles className="w-3 h-3" />
              Load Sample Template
            </button>
          </div>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={12}
            className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded p-4 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:border-[#F27D26]"
            placeholder={format === 'csv' ? sampleCSV : sampleJSON}
          />
        </div>

        {resultMessage && (
          <div className={`p-4 rounded text-xs font-semibold flex items-center gap-2 ${
            resultMessage.startsWith('Error')
              ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
              : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
          }`}>
            {resultMessage.startsWith('Error') ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
            <span>{resultMessage}</span>
          </div>
        )}

        <div className="pt-2">
          <ActionButton
            loading={isImporting}
            variant="primary"
            onClick={handleImport}
            className="w-full sm:w-auto px-8 py-2.5"
          >
            Run 1-Click Bulk Import
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
