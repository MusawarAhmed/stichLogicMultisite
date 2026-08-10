'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { dbGetQuizQuestions } from '@/lib/db';
import { ArrowLeft, BrainCircuit, CheckCircle2, XCircle, RefreshCw, ListRestart, ChevronRight, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

type QuizState = 'CONFIG' | 'ACTIVE' | 'RESULTS';

export default function SubjectQuizPage() {
  const params = useParams();
  const router = useRouter();
  const subject = (params.subject as string).toUpperCase();

  const [allQuestions, setAllQuestions] = useState<any[]>([]);
  const [activeQuestions, setActiveQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Config State
  const [quizState, setQuizState] = useState<QuizState>('CONFIG');
  const [numQuestions, setNumQuestions] = useState<number>(10);
  const [isShuffle, setIsShuffle] = useState<boolean>(true);

  // Active State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    if (quizState !== 'ACTIVE') return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input (not applicable here, but good practice)
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      const currentQuestion = activeQuestions[currentIndex];
      
      if (e.key === 'ArrowRight') {
        if (currentIndex < activeQuestions.length - 1) setCurrentIndex(prev => prev + 1);
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
      } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
        const optionIndex = parseInt(e.key) - 1;
        if (currentQuestion && optionIndex < currentQuestion.options.length) {
          setAnswers(prev => ({...prev, [currentIndex]: optionIndex}));
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [quizState, currentIndex, activeQuestions]);

  useEffect(() => {
    async function load() {
      const data = await dbGetQuizQuestions();
      const filtered = data.filter((q: any) => q.courseCode === subject);
      if (filtered.length > 0) {
        setAllQuestions(filtered);
        setNumQuestions(Math.min(10, filtered.length));
      }
      setLoading(false);
    }
    load();
  }, [subject]);

  const handleStartQuiz = () => {
    let selected = [...allQuestions];
    if (isShuffle) {
      selected = selected.sort(() => Math.random() - 0.5);
    }
    selected = selected.slice(0, numQuestions);
    setActiveQuestions(selected);
    setCurrentIndex(0);
    setAnswers({});
    setQuizState('ACTIVE');
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length < activeQuestions.length) {
      if (!confirm('You have unanswered questions. Are you sure you want to finish?')) return;
    }
    setQuizState('RESULTS');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading {subject} Quizzes...</div>;
  if (allQuestions.length === 0) return (
    <div className="min-h-screen flex items-center justify-center flex-col gap-4">
      <div className="text-xl text-slate-700">No questions found for {subject}</div>
      <Link href="/quizzes" className="text-amber-500 hover:underline flex items-center gap-2"><ArrowLeft className="w-4 h-4" /> Go back</Link>
    </div>
  );

  // === CONFIG VIEW ===
  if (quizState === 'CONFIG') {
    return (
      <div className="min-h-screen bg-slate-50 py-12 px-6">
        <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-8">
          <Link href="/quizzes" className="text-sm font-medium text-slate-500 hover:text-slate-800 flex items-center gap-2 w-fit">
            <ArrowLeft className="w-4 h-4" /> Back to Subjects
          </Link>
          
          <div>
            <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
              <span className="text-amber-500">{subject}</span> Practice
            </h1>
            <p className="text-slate-500 mt-2">Configure your session. {allQuestions.length} questions available.</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Number of Questions</label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="1" 
                  max={allQuestions.length} 
                  value={numQuestions} 
                  onChange={(e) => setNumQuestions(Number(e.target.value))}
                  className="flex-1 accent-amber-500 cursor-pointer"
                />
                <input 
                  type="number"
                  min="1"
                  max={allQuestions.length}
                  value={numQuestions}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= 1 && val <= allQuestions.length) setNumQuestions(val);
                  }}
                  className="w-20 px-3 py-2 border border-slate-300 rounded-lg text-center font-bold focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                />
              </div>
              <div className="flex justify-between text-xs text-slate-500 font-mono mt-1 pr-24">
                <span>1</span>
                <span>{allQuestions.length}</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div>
                <div className="font-bold text-slate-900">Shuffle Questions</div>
                <div className="text-xs text-slate-500">Randomize the order of questions</div>
              </div>
              <button 
                onClick={() => setIsShuffle(!isShuffle)}
                className={`w-12 h-6 rounded-full relative transition-colors ${isShuffle ? 'bg-amber-500' : 'bg-slate-300'}`}
              >
                <div className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-all shadow-sm ${isShuffle ? 'left-6' : 'left-0.5'}`} />
              </button>
            </div>
          </div>

          <button onClick={handleStartQuiz} className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors">
            <BrainCircuit className="w-5 h-5" /> Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // === ACTIVE VIEW ===
  if (quizState === 'ACTIVE') {
    const currentQuestion = activeQuestions[currentIndex];
    const isAnswered = answers[currentIndex] !== undefined;

    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <button onClick={() => { if(confirm('Quit quiz and return to config?')) setQuizState('CONFIG'); }} className="text-slate-400 hover:text-slate-800 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="font-bold font-mono text-slate-900">{subject} <span className="text-slate-400 ml-2">Q {currentIndex + 1}/{activeQuestions.length}</span></div>
          </div>
          <button 
            onClick={handleSubmit} 
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold rounded-lg transition-colors"
          >
            Finish Exam
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-slate-100 w-full">
          <div className="h-full bg-amber-500 transition-all duration-300" style={{ width: `${((currentIndex + 1) / activeQuestions.length) * 100}%` }} />
        </div>

        <div className="flex-1 max-w-4xl mx-auto w-full p-4 md:p-6 py-8 flex flex-col">
          {/* Keyboard Shortcuts Hint */}
          <div className="text-center text-xs text-slate-400 font-medium mb-4 flex items-center justify-center gap-4">
            <span>Tip: Use keyboard for speed!</span>
            <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-slate-200 text-slate-600 rounded">1</kbd> - <kbd className="px-1.5 py-0.5 bg-slate-200 text-slate-600 rounded">4</kbd> to select</span>
            <span className="flex items-center gap-1"><kbd className="px-1.5 py-0.5 bg-slate-200 text-slate-600 rounded">←</kbd> <kbd className="px-1.5 py-0.5 bg-slate-200 text-slate-600 rounded">→</kbd> to navigate</span>
          </div>

          {/* Question */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-200 mb-6 max-w-full overflow-hidden">
            <h2 className="text-xl md:text-2xl font-medium text-slate-900 leading-relaxed whitespace-pre-wrap break-words">{currentQuestion.question}</h2>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
            {currentQuestion.options.map((opt: string, i: number) => {
              const isSelected = answers[currentIndex] === i;
              return (
                <button
                  key={i}
                  onClick={() => setAnswers({...answers, [currentIndex]: i})}
                  className={`w-full text-left p-4 md:p-5 rounded-xl border-2 transition-all flex items-start gap-4 ${
                    isSelected 
                      ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-sm' 
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className={`w-6 h-6 shrink-0 rounded-full border-2 flex items-center justify-center mt-0.5 ${isSelected ? 'border-amber-500 bg-amber-500 text-white' : 'border-slate-300'}`}>
                    <span className="text-xs font-bold">{i + 1}</span>
                  </div>
                  <span className="text-base md:text-lg whitespace-pre-wrap break-words">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-auto">
            <button 
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex(prev => prev - 1)}
              className="px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors disabled:opacity-30 hover:bg-slate-200 bg-slate-100 text-slate-700"
            >
              <ChevronLeft className="w-5 h-5" /> Previous
            </button>

            {currentIndex < activeQuestions.length - 1 ? (
              <button 
                onClick={() => setCurrentIndex(prev => prev + 1)}
                className="px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors hover:bg-slate-200 bg-slate-100 text-slate-700"
              >
                Next <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button 
                onClick={handleSubmit}
                className="px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors hover:bg-amber-600 bg-amber-500 text-white"
              >
                Submit Exam <CheckCircle2 className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Question Navigator Grid */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-wider text-center">Question Navigator</div>
            <div className="flex flex-wrap justify-center gap-2">
              {activeQuestions.map((_, i) => {
                const isCurrent = i === currentIndex;
                const hasAnswer = answers[i] !== undefined;
                return (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-10 h-10 rounded-lg text-sm font-bold flex items-center justify-center transition-all ${
                      isCurrent ? 'ring-2 ring-amber-500 ring-offset-2 bg-slate-900 text-white' : 
                      hasAnswer ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' : 
                      'bg-white border border-slate-200 text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {i + 1}
                  </button>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    );
  }

  // === RESULTS VIEW ===
  if (quizState === 'RESULTS') {
    let score = 0;
    activeQuestions.forEach((q, i) => {
      if (answers[i] === q.correct) score++;
    });
    const percentage = Math.round((score / activeQuestions.length) * 100);
    const passed = percentage >= 50;

    return (
      <div className="min-h-screen bg-slate-50 py-12 px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Score Card */}
          <div className="bg-white rounded-3xl p-10 text-center shadow-sm border border-slate-200">
            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full mb-6 ${passed ? 'bg-emerald-100 text-emerald-500' : 'bg-rose-100 text-rose-500'}`}>
              {passed ? <CheckCircle2 className="w-12 h-12" /> : <XCircle className="w-12 h-12" />}
            </div>
            <h1 className="text-5xl font-black text-slate-900 mb-2">{score} / {activeQuestions.length}</h1>
            <p className="text-xl text-slate-500 font-medium mb-8">You scored {percentage}%</p>

            <div className="flex flex-wrap justify-center gap-4">
              <button onClick={() => setQuizState('CONFIG')} className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl flex items-center gap-2 transition-colors">
                <ListRestart className="w-5 h-5" /> Reconfigure
              </button>
              <button onClick={handleStartQuiz} className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center gap-2 transition-colors">
                <RefreshCw className="w-5 h-5" /> Retake Quiz
              </button>
              <Link href="/quizzes" className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl transition-colors">
                All Subjects
              </Link>
            </div>
          </div>

          {/* Detailed Review */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900 px-2">Detailed Review</h3>
            {activeQuestions.map((q, i) => {
              const userAnswer = answers[i];
              const isCorrect = userAnswer === q.correct;
              const isUnanswered = userAnswer === undefined;

              return (
                <div key={i} className={`bg-white rounded-2xl p-6 border-l-4 shadow-sm ${isCorrect ? 'border-l-emerald-500' : 'border-l-rose-500'}`}>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 shrink-0 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-sm">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-medium text-slate-900 mb-4">{q.question}</h4>
                      <div className="space-y-2">
                        {q.options.map((opt: string, optIdx: number) => {
                          let bgColor = "bg-slate-50 text-slate-600 border-slate-200";
                          let icon = null;

                          if (optIdx === q.correct) {
                            bgColor = "bg-emerald-50 text-emerald-800 border-emerald-200 ring-1 ring-emerald-500";
                            icon = <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
                          } else if (optIdx === userAnswer) {
                            bgColor = "bg-rose-50 text-rose-800 border-rose-200 ring-1 ring-rose-500";
                            icon = <XCircle className="w-4 h-4 text-rose-500" />;
                          }

                          return (
                            <div key={optIdx} className={`p-3 rounded-lg border flex items-center gap-3 ${bgColor}`}>
                              {icon || <div className="w-4 h-4" />}
                              <span>{opt}</span>
                            </div>
                          );
                        })}
                      </div>
                      {isUnanswered && <div className="text-rose-500 font-bold text-sm mt-3">You did not answer this question.</div>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    );
  }

  return null;
}
