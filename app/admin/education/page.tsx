'use client';

import React, { useState, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import {
  BookOpen, Plus, Search, ArrowLeft, ArrowRight, RefreshCw, GraduationCap, Users, FileText, Trash2, LayoutDashboard, TrendingUp, BarChart3
} from 'lucide-react';
import { dbGetCourses, dbSaveCourse, dbGetMaterials, dbSaveMaterial, dbDeleteMaterial, dbGetQuizQuestions, dbSaveQuizQuestions, dbDeleteQuizQuestion, dbGetPastPapers, dbSavePastPaper, dbDeletePastPaper } from '@/lib/db';
import { ActionButton, notify } from '@/components/UIFeedback';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { BrainCircuit, Upload, CheckSquare, ExternalLink } from 'lucide-react';

const getTimestamp = () => Date.now();
const getRandomInt = () => Math.floor(100 + Math.random() * 900);
const getRandomElement = (arr: any[]) => arr[Math.floor(Math.random() * arr.length)];

const HighlightText = ({ text, highlight }: { text: string, highlight: string }) => {
  if (!highlight.trim()) return <>{text}</>;
  const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === highlight.toLowerCase() ? (
          <span key={i} className="bg-amber-200 dark:bg-amber-500/40 text-amber-900 dark:text-amber-100 rounded-sm px-0.5">{part}</span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
};

function EducationContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get('tab') || 'overview';

  const setActiveTab = (tab: string) => {
    router.push(`${pathname}?tab=${tab}`);
  };

  // State for Courses
  const [courses, setCourses] = useState<any[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [courseSearch, setCourseSearch] = useState('');

  // State for Materials
  const [materials, setMaterials] = useState<any[]>([]);
  const [loadingMaterials, setLoadingMaterials] = useState(true);
  const [materialSearch, setMaterialSearch] = useState('');

  // State for Quizzes
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [loadingQuizzes, setLoadingQuizzes] = useState(true);
  const [quizSearch, setQuizSearch] = useState('');
  const [selectedQuizSubject, setSelectedQuizSubject] = useState<string | null>(null);

  // Course Modal
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [isCourseSubmitting, setIsCourseSubmitting] = useState(false);
  const [courseCode, setCourseCode] = useState('');
  const [courseName, setCourseName] = useState('');
  const [courseDifficulty, setCourseDifficulty] = useState('Medium');

  // Material Modal
  const [isMaterialModalOpen, setIsMaterialModalOpen] = useState(false);
  const [isMaterialSubmitting, setIsMaterialSubmitting] = useState(false);
  const [editingMaterialId, setEditingMaterialId] = useState<string | null>(null);
  const [matCourseCode, setMatCourseCode] = useState('');
  const [matTitle, setMatTitle] = useState('');
  const [matDriveLink, setMatDriveLink] = useState('');
  const [matDepartment, setMatDepartment] = useState('');

  // Quiz Modal
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [quizCourseCode, setQuizCourseCode] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [isParsing, setIsParsing] = useState(false);

  // Past Papers State & Modal
  const [pastPapers, setPastPapers] = useState<any[]>([]);
  const [loadingPastPapers, setLoadingPastPapers] = useState(true);
  const [pastPaperSearch, setPastPaperSearch] = useState('');
  const [isPPModalOpen, setIsPPModalOpen] = useState(false);
  const [isPPSubmitting, setIsPPSubmitting] = useState(false);
  const [editingPPId, setEditingPPId] = useState<string | null>(null);
  const [ppCourseCode, setPPCourseCode] = useState('');
  const [ppDepartment, setPPDepartment] = useState('');
  const [ppTitle, setPPTitle] = useState('');
  const [ppLinks, setPPLinks] = useState<{ title: string, url: string }[]>([{ title: '', url: '' }]);

  // Bulk Links Modal
  const [isBulkLinkModalOpen, setIsBulkLinkModalOpen] = useState(false);
  const [isBulkSubmitting, setIsBulkSubmitting] = useState(false);
  const [bulkCourseCode, setBulkCourseCode] = useState('');
  const [bulkLinkType, setBulkLinkType] = useState('Midterm');
  const [bulkLinksText, setBulkLinksText] = useState('');

  const loadData = useCallback(async () => {
    setLoadingCourses(true);
    setLoadingMaterials(true);
    setLoadingQuizzes(true);
    setLoadingPastPapers(true);
    const [cData, mData, qData, ppData] = await Promise.all([
      dbGetCourses(),
      dbGetMaterials(),
      dbGetQuizQuestions(),
      dbGetPastPapers()
    ]);
    setCourses(cData);
    setMaterials(mData);
    setQuizzes(qData);
    setPastPapers(ppData);
    setLoadingCourses(false);
    setLoadingMaterials(false);
    setLoadingQuizzes(false);
    setLoadingPastPapers(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // --- Course Handlers ---
  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseCode || !courseName) return;
    setIsCourseSubmitting(true);
    const newCourse = {
      id: `CRS-${getRandomInt()}`,
      code: courseCode.toUpperCase().trim(),
      name: courseName,
      students: 0,
      status: 'Published',
      difficulty: courseDifficulty
    };
    const updated = await dbSaveCourse(newCourse);
    setCourses(updated);
    setIsCourseSubmitting(false);
    setIsCourseModalOpen(false);
    setCourseCode('');
    setCourseName('');
    notify(`Course ${courseCode} published!`, 'success');
  };

  const handleToggleCourseStatus = async (course: any) => {
    const nextStatus = course.status === 'Published' ? 'Draft' : 'Published';
    const updated = await dbSaveCourse({ ...course, status: nextStatus });
    setCourses(updated);
    notify(`Course ${course.code} is now ${nextStatus}`, 'info');
  };

  // --- Material Handlers ---
  const handleAddMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!matCourseCode || !matTitle) return;
    setIsMaterialSubmitting(true);

    const dept = matDepartment.trim() || matCourseCode.replace(/[0-9]/g, '');

    const newMat = {
      id: editingMaterialId || undefined,
      course_code: matCourseCode.toUpperCase().trim(),
      title: matTitle,
      file_type: 'pdf',
      file_id: matDriveLink || `drive_${matCourseCode.toLowerCase()}_${getTimestamp()}`,
      department: dept.toUpperCase()
    };

    const updated = await dbSaveMaterial(newMat);
    setMaterials(updated);
    setIsMaterialSubmitting(false);
    setIsMaterialModalOpen(false);
    resetMaterialForm();
    notify(editingMaterialId ? `Material "${matTitle}" updated!` : `Material "${matTitle}" saved!`, 'success');
  };

  const resetMaterialForm = () => {
    setEditingMaterialId(null);
    setMatCourseCode('');
    setMatTitle('');
    setMatDriveLink('');
    setMatDepartment('');
  };

  const handleEditMaterial = (mat: any) => {
    setEditingMaterialId(mat.id);
    setMatCourseCode(mat.course_code);
    setMatTitle(mat.title);
    setMatDriveLink(mat.file_id);
    setMatDepartment(mat.department || mat.course_code.replace(/[0-9]/g, '').toUpperCase());
    setIsMaterialModalOpen(true);
  };

  const handleDeleteMaterial = async (id: string, title: string) => {
    if (!confirm(`Delete material "${title}"?`)) return;
    const updated = await dbDeleteMaterial(id);
    setMaterials(updated);
    notify(`Deleted material ${title}`, 'info');
  };

  // --- Past Papers Handlers ---
  const handleAddPastPaper = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ppCourseCode || !ppTitle) return;
    setIsPPSubmitting(true);

    const dept = ppDepartment.trim() || ppCourseCode.replace(/[0-9]/g, '');
    const validLinks = ppLinks.filter(link => link.title.trim() && link.url.trim());

    const newPP = {
      id: editingPPId || undefined,
      course_code: ppCourseCode.toUpperCase().trim(),
      title: ppTitle,
      department: dept.toUpperCase(),
      links: validLinks
    };

    const updated = await dbSavePastPaper(newPP);
    setPastPapers(updated);
    setIsPPSubmitting(false);
    setIsPPModalOpen(false);
    resetPPForm();
    notify(editingPPId ? `Past Papers updated!` : `Past Papers saved!`, 'success');
  };

  const resetPPForm = () => {
    setEditingPPId(null);
    setPPCourseCode('');
    setPPDepartment('');
    setPPTitle('');
    setPPLinks([{ title: '', url: '' }]);
  };

  const handleEditPastPaper = (pp: any) => {
    setEditingPPId(pp.id);
    setPPCourseCode(pp.course_code);
    setPPDepartment(pp.department || pp.course_code.replace(/[0-9]/g, '').toUpperCase());
    setPPTitle(pp.title);
    setPPLinks(pp.links && pp.links.length > 0 ? pp.links : [{ title: '', url: '' }]);
    setIsPPModalOpen(true);
  };

  const handleDeletePastPaper = async (id: string, title: string) => {
    if (!confirm(`Delete past paper collection "${title}"?`)) return;
    const updated = await dbDeletePastPaper(id);
    setPastPapers(updated);
    notify(`Deleted past paper collection ${title}`, 'info');
  };

  const updatePPLink = (index: number, field: 'title' | 'url', value: string) => {
    const newLinks = [...ppLinks];
    newLinks[index][field] = value;
    setPPLinks(newLinks);
  };

  const addPPLink = () => setPPLinks([...ppLinks, { title: '', url: '' }]);
  const removePPLink = (index: number) => {
    if (ppLinks.length > 1) {
      setPPLinks(ppLinks.filter((_, i) => i !== index));
    }
  };

  const handleBulkLinksSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkCourseCode || !bulkLinksText) return;
    setIsBulkSubmitting(true);

    const urls = bulkLinksText.split(/[\n,]+/).map(u => u.trim()).filter(u => u.length > 0);
    
    // Grab existing past paper for this course
    const existingPP = pastPapers.find((p: any) => p.course_code === bulkCourseCode.toUpperCase().trim());
    
    const newLinksToAdd = urls.map((url, i) => ({
      title: `${bulkLinkType} File ${i + 1}`,
      url: url
    }));

    let updated;
    if (existingPP) {
      const updatedPP = {
        ...existingPP,
        links: [...(existingPP.links || []), ...newLinksToAdd]
      };
      updated = await dbSavePastPaper(updatedPP);
    } else {
      const newPP = {
        course_code: bulkCourseCode.toUpperCase().trim(),
        title: `${bulkCourseCode.toUpperCase().trim()} Past Papers`,
        department: bulkCourseCode.replace(/[0-9]/g, '').toUpperCase(),
        links: newLinksToAdd
      };
      updated = await dbSavePastPaper(newPP);
    }

    setPastPapers(updated);
    setIsBulkSubmitting(false);
    setIsBulkLinkModalOpen(false);
    setBulkCourseCode('');
    setBulkLinkType('Midterm');
    setBulkLinksText('');
    notify(`Added ${urls.length} links to ${bulkCourseCode.toUpperCase()}`, 'success');
  };

  // --- Quiz Handlers ---
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
      alert('Native browser parsing for PDFs is restricted. Please convert to Text/Markdown or copy-paste the text directly into the box.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (evt) => {
      setPastedText(evt.target?.result as string);
    };
    reader.readAsText(file);
  };

  const handleParseAndSaveQuizzes = async () => {
    if (!quizCourseCode || !pastedText) return;
    setIsParsing(true);

    let generatedQuestions: any[] = [];

    const isMarkdown = /[-*]\s*\[[x ]\]/i.test(pastedText);

    if (isMarkdown) {
      // Basic MD parser
      const blocks = pastedText.split('##').filter(b => b.trim().length > 0);
      blocks.forEach((block, index) => {
        if (!/[-*]\s*\[/.test(block)) return; // Skip if no options
        const lines = block.split('\n').map(l => l.trim()).filter(l => l);
        const questionText = lines[0].replace(/^\d+\./, '').trim();
        const options: string[] = [];
        let correctIndex = 0;

        lines.slice(1).forEach(line => {
          if (/^[-*]\s*\[[xX]\]/.test(line)) {
            correctIndex = options.length;
            options.push(line.replace(/^[-*]\s*\[[xX]\]/, '').trim());
          } else if (/^[-*]\s*\[\s\]/.test(line)) {
            options.push(line.replace(/^[-*]\s*\[\s\]/, '').trim());
          }
        });

        if (options.length > 0) {
          generatedQuestions.push({
            id: `Q-IMP-${getTimestamp()}-${index}`,
            courseCode: quizCourseCode.toUpperCase().trim(),
            question: questionText,
            options,
            correct: correctIndex
          });
        }
      });
    } else {
      // Heuristic plain text parser
      const sentences = pastedText.match(/[^.!?]+[.!?]+/g) || [];
      sentences.forEach((sentence, index) => {
        const clean = sentence.trim();
        if (clean.length > 30) {
          const words = clean.split(' ');
          const longWords = words.filter(w => w.length > 5);
          if (longWords.length > 0) {
            const answer = getRandomElement(longWords).replace(/[.,!?;:]/g, '');
            const questionText = clean.replace(answer, '________');
            generatedQuestions.push({
              id: `Q-HEU-${getTimestamp()}-${index}`,
              courseCode: quizCourseCode.toUpperCase().trim(),
              question: questionText,
              options: [answer, 'Random Distractor 1', 'Random Distractor 2', 'Random Distractor 3'],
              correct: 0
            });
          }
        }
      });
      // Limit heuristic generation to 5 for sanity
      generatedQuestions = generatedQuestions.slice(0, 5);
    }

    if (generatedQuestions.length === 0) {
      notify('No valid questions could be parsed. Check your format.', 'error');
      setIsParsing(false);
      return;
    }

    const updated = await dbSaveQuizQuestions(generatedQuestions);
    setQuizzes(updated);
    notify(`Successfully imported ${generatedQuestions.length} quizzes!`, 'success');
    setIsParsing(false);
    setIsQuizModalOpen(false);
    setPastedText('');
  };

  const handleDeleteQuiz = async (id: string) => {
    if (!confirm('Delete this question?')) return;
    const updated = await dbDeleteQuizQuestion(id);
    setQuizzes(updated);
    notify('Question deleted', 'info');
  };

  // Filters
  const filteredCourses = courses.filter(c =>
    c.code.toLowerCase().includes(courseSearch.toLowerCase()) ||
    c.name.toLowerCase().includes(courseSearch.toLowerCase())
  );

  const filteredMaterials = materials.filter(m =>
    m.course_code.toLowerCase().includes(materialSearch.toLowerCase()) ||
    m.title.toLowerCase().includes(materialSearch.toLowerCase()) ||
    (m.department && m.department.toLowerCase().includes(materialSearch.toLowerCase()))
  );

  const groupedAdminMaterials = filteredMaterials.reduce((acc: any, mat: any) => {
    const dept = mat.department || mat.course_code.replace(/[0-9]/g, '').toUpperCase();
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(mat);
    return acc;
  }, {});

  const filteredPastPapers = pastPapers.filter(pp =>
    pp.course_code.toLowerCase().includes(pastPaperSearch.toLowerCase()) ||
    pp.title.toLowerCase().includes(pastPaperSearch.toLowerCase()) ||
    (pp.department && pp.department.toLowerCase().includes(pastPaperSearch.toLowerCase()))
  );

  const groupedAdminPPs = filteredPastPapers.reduce((acc: any, pp: any) => {
    const dept = pp.department || pp.course_code.replace(/[0-9]/g, '').toUpperCase();
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(pp);
    return acc;
  }, {});

  const filteredQuizzes = quizzes.filter(q =>
    (selectedQuizSubject ? q.courseCode === selectedQuizSubject : true) &&
    (q.courseCode.toLowerCase().includes(quizSearch.toLowerCase()) ||
      q.question.toLowerCase().includes(quizSearch.toLowerCase()))
  );

  const uniqueSubjects = Array.from(new Set(quizzes.map(q => q.courseCode)));
  const filteredSubjects = uniqueSubjects.filter(sub => sub.toLowerCase().includes(quizSearch.toLowerCase()));

  // Graph Data (Dummy)
  const growthData = [
    { month: 'Jan', students: 1200, materials: 10 },
    { month: 'Feb', students: 1500, materials: 25 },
    { month: 'Mar', students: 1850, materials: 40 },
    { month: 'Apr', students: 2300, materials: 65 },
  ];

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full space-y-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#2A2A2D]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link href="/admin" className="text-xs font-mono text-[#A855F7] hover:underline flex items-center gap-1">
              <ArrowLeft className="w-3 h-3" />
              BACK TO ADMIN
            </Link>
          </div>
          <h1 className="text-2xl md:text-3xl font-light text-slate-900 dark:text-white flex items-center gap-3">
            Education & LMS Dashboard
          </h1>
          <p className="text-xs font-mono text-slate-500 dark:text-[#888] mt-1">
            VIRTUAL UNIVERSITY EXAM PREPARATION & HANDOUT MODULES
          </p>
        </div>

        <div className="flex gap-3">
          <ActionButton variant="secondary" onClick={loadData}>
            <RefreshCw className="w-3.5 h-3.5" />
            Sync Data
          </ActionButton>
        </div>
      </div>

      {/* INNER TABS NAVIGATION */}
      <div className="flex space-x-1 p-1 bg-slate-100 dark:bg-[#121214] rounded-lg border border-slate-200 dark:border-[#1F1F22] w-fit">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all ${activeTab === 'overview'
            ? 'bg-white dark:bg-[#1C1C1F] text-[#A855F7] shadow-xs border border-slate-200 dark:border-[#2A2A2D]'
            : 'text-slate-500 dark:text-[#888] hover:text-slate-900 dark:hover:text-white'
            }`}
        >
          <LayoutDashboard className="w-4 h-4" /> Overview
        </button>
        <button
          onClick={() => setActiveTab('courses')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all ${activeTab === 'courses'
            ? 'bg-white dark:bg-[#1C1C1F] text-[#A855F7] shadow-xs border border-slate-200 dark:border-[#2A2A2D]'
            : 'text-slate-500 dark:text-[#888] hover:text-slate-900 dark:hover:text-white'
            }`}
        >
          <BookOpen className="w-4 h-4" /> Course Manager
        </button>
        <button
          onClick={() => setActiveTab('materials')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all ${activeTab === 'materials'
            ? 'bg-white dark:bg-[#1C1C1F] text-[#14B8A6] shadow-xs border border-slate-200 dark:border-[#2A2A2D]'
            : 'text-slate-500 dark:text-[#888] hover:text-slate-900 dark:hover:text-white'
            }`}
        >
          <FileText className="w-4 h-4" /> VU Handouts
        </button>
        <button
          onClick={() => setActiveTab('past_papers')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all ${activeTab === 'past_papers'
            ? 'bg-white dark:bg-[#1C1C1F] text-[#F27D26] shadow-xs border border-slate-200 dark:border-[#2A2A2D]'
            : 'text-slate-500 dark:text-[#888] hover:text-slate-900 dark:hover:text-white'
            }`}
        >
          <FileText className="w-4 h-4" /> Past Papers
        </button>
        <button
          onClick={() => setActiveTab('quizzes')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all ${activeTab === 'quizzes'
            ? 'bg-white dark:bg-[#1C1C1F] text-[#F59E0B] shadow-xs border border-slate-200 dark:border-[#2A2A2D]'
            : 'text-slate-500 dark:text-[#888] hover:text-slate-900 dark:hover:text-white'
            }`}
        >
          <BrainCircuit className="w-4 h-4" /> Quizzes
        </button>
      </div>

      {/* --- OVERVIEW TAB --- */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-5 rounded-xl shadow-xs">
              <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
                <span>Total Enrolled Students</span>
                <Users className="w-4 h-4 text-[#A855F7]" />
              </div>
              <div className="text-3xl font-mono font-bold text-slate-900 dark:text-white mt-3">2,300</div>
              <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-semibold mt-2">
                <TrendingUp className="w-3 h-3" /> +12% this month
              </div>
            </div>

            <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-5 rounded-xl shadow-xs">
              <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
                <span>Active LMS Courses</span>
                <BookOpen className="w-4 h-4 text-[#A855F7]" />
              </div>
              <div className="text-3xl font-mono font-bold text-slate-900 dark:text-white mt-3">{courses.length}</div>
              <div className="text-[10px] text-slate-400 mt-2">Managing {materials.length} total resources</div>
            </div>

            <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-5 rounded-xl shadow-xs">
              <div className="flex justify-between items-center text-xs text-slate-500 dark:text-[#888]">
                <span>Quiz Question Bank</span>
                <CheckSquare className="w-4 h-4 text-[#F59E0B]" />
              </div>
              <div className="text-3xl font-mono font-bold text-slate-900 dark:text-white mt-3">{quizzes.length}</div>
              <div className="text-[10px] text-emerald-500 font-semibold mt-2">Ready for assessment</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-xl p-5 shadow-xs">
              <h3 className="text-sm font-semibold mb-6 flex items-center gap-2 text-slate-900 dark:text-white">
                <BarChart3 className="w-4 h-4 text-[#A855F7]" />
                Student Enrollment Growth
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={growthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="month" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                    <RechartsTooltip
                      contentStyle={{ backgroundColor: '#1C1C1F', border: '1px solid #333', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Line type="monotone" dataKey="students" stroke="#A855F7" strokeWidth={3} dot={{ r: 4, fill: '#A855F7' }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-xl p-5 shadow-xs">
              <h3 className="text-sm font-semibold mb-6 flex items-center gap-2 text-slate-900 dark:text-white">
                <FileText className="w-4 h-4 text-[#14B8A6]" />
                Materials Uploaded Over Time
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={growthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="month" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                    <RechartsTooltip
                      contentStyle={{ backgroundColor: '#1C1C1F', border: '1px solid #333', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="materials" fill="#14B8A6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- COURSES TAB --- */}
      {activeTab === 'courses' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">LMS Course Catalog</h2>
              <Link href="/learning" target="_blank" className="text-xs text-[#A855F7] hover:underline flex items-center gap-1 bg-purple-50 dark:bg-purple-500/10 px-2 py-1 rounded">
                Check on Frontend <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
            <ActionButton variant="purple" onClick={() => setIsCourseModalOpen(true)}>
              <Plus className="w-3.5 h-3.5" /> Add Course
            </ActionButton>
          </div>
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg overflow-hidden shadow-xs">
            <div className="p-4 border-b border-slate-200 dark:border-[#1F1F22]">
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search course code or name..."
                  value={courseSearch}
                  onChange={(e) => setCourseSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#A855F7]"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-50 dark:bg-[#1A1A1D] text-slate-500 dark:text-[#555]">
                  <tr>
                    <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">CODE</th>
                    <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">TITLE</th>
                    <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">STUDENTS</th>
                    <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">DIFFICULTY</th>
                    <th className="p-4 border-b border-slate-200 dark:border-[#2A2A2D]">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#1F1F22]">
                  {loadingCourses ? (
                    <tr><td colSpan={5} className="p-6 text-center text-slate-400">Loading courses...</td></tr>
                  ) : filteredCourses.map(course => (
                    <tr key={course.id} className="hover:bg-slate-50 dark:hover:bg-[#1C1C1F]">
                      <td className="p-4"><span className="px-2 py-1 rounded bg-purple-500/10 text-purple-600 font-bold">{course.code}</span></td>
                      <td className="p-4 font-sans font-semibold text-slate-900 dark:text-white">{course.name}</td>
                      <td className="p-4 text-slate-500">{course.students}</td>
                      <td className="p-4 text-amber-500">{course.difficulty}</td>
                      <td className="p-4">
                        <button onClick={() => handleToggleCourseStatus(course)} className="px-2 py-1 rounded border border-slate-200 dark:border-[#333] hover:bg-slate-100 dark:hover:bg-[#2A2A2D] text-[10px]">
                          {course.status}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* --- MATERIALS TAB --- */}
      {activeTab === 'materials' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">VU Handouts</h2>
              <Link href="/handouts" target="_blank" className="text-xs text-[#14B8A6] hover:underline flex items-center gap-1 bg-teal-50 dark:bg-teal-500/10 px-2 py-1 rounded">
                Check on Frontend <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
            <div className="flex gap-2">
              <ActionButton variant="teal" onClick={() => { resetMaterialForm(); setIsMaterialModalOpen(true); }}>
                <Plus className="w-3.5 h-3.5" /> Add Handout
              </ActionButton>
            </div>
          </div>
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg overflow-hidden shadow-xs">
            <div className="p-4 border-b border-slate-200 dark:border-[#1F1F22]">
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search materials..."
                  value={materialSearch}
                  onChange={(e) => setMaterialSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#14B8A6]"
                />
              </div>
            </div>
            <div className="p-4 space-y-8">
              {loadingMaterials ? (
                <div className="p-6 text-center text-slate-400 font-mono text-sm">Loading materials...</div>
              ) : Object.keys(groupedAdminMaterials).length === 0 ? (
                <div className="p-6 text-center text-slate-400 font-mono text-sm">No handouts found.</div>
              ) : (
                Object.entries(groupedAdminMaterials).map(([dept, mats]: [string, any]) => (
                  <div key={dept} className="space-y-3">
                    <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-[#2A2A2D] pb-2">
                      <FileText className="w-4 h-4 text-[#14B8A6]" /> {dept} Department Group
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {mats.map((mat: any) => (
                        <div key={mat.id} className="bg-slate-50 dark:bg-[#1A1A1D] border border-slate-200 dark:border-[#2A2A2D] rounded-lg p-4 flex flex-col justify-between group hover:border-[#14B8A6] transition-colors">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <span className="px-2 py-1 bg-teal-500/10 text-teal-600 dark:text-teal-400 text-xs font-mono font-bold rounded">
                                {mat.course_code}
                              </span>
                              <span className="text-[10px] uppercase font-bold text-slate-400 border border-slate-200 dark:border-[#333] px-1.5 py-0.5 rounded">
                                {mat.file_type}
                              </span>
                            </div>
                            <h4 className="font-semibold text-sm text-slate-900 dark:text-white line-clamp-2">{mat.title}</h4>
                            <p className="text-[10px] text-slate-500 font-mono mt-2 truncate" title={mat.file_id}>ID: {mat.file_id}</p>
                          </div>
                          <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-200 dark:border-[#2A2A2D]">
                            <button onClick={() => handleEditMaterial(mat)} className="text-xs text-slate-500 hover:text-[#14B8A6] transition-colors">Edit</button>
                            <button onClick={() => handleDeleteMaterial(mat.id, mat.title)} className="text-xs text-slate-500 hover:text-rose-500 transition-colors">Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- PAST PAPERS TAB --- */}
      {activeTab === 'past_papers' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Past Papers & Solved Files</h2>
              <Link href="/pastpapers" target="_blank" className="text-xs text-[#F27D26] hover:underline flex items-center gap-1 bg-orange-50 dark:bg-orange-500/10 px-2 py-1 rounded">
                Check on Frontend <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
            <div className="flex gap-2">
              <ActionButton variant="secondary" onClick={() => setIsBulkLinkModalOpen(true)}>
                <Plus className="w-3.5 h-3.5" /> Bulk Add Links
              </ActionButton>
              <ActionButton variant="primary" onClick={() => { resetPPForm(); setIsPPModalOpen(true); }}>
                <Plus className="w-3.5 h-3.5" /> Add Past Papers
              </ActionButton>
            </div>
          </div>
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg overflow-hidden shadow-xs">
            <div className="p-4 border-b border-slate-200 dark:border-[#1F1F22]">
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search past papers..."
                  value={pastPaperSearch}
                  onChange={(e) => setPastPaperSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                />
              </div>
            </div>
            <div className="p-4 space-y-8">
              {loadingPastPapers ? (
                <div className="p-6 text-center text-slate-400 font-mono text-sm">Loading past papers...</div>
              ) : Object.keys(groupedAdminPPs).length === 0 ? (
                <div className="p-6 text-center text-slate-400 font-mono text-sm">No past papers found.</div>
              ) : (
                Object.entries(groupedAdminPPs).map(([dept, pps]: [string, any]) => (
                  <div key={dept} className="space-y-3">
                    <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-200 dark:border-[#2A2A2D] pb-2">
                      <FileText className="w-4 h-4 text-[#F27D26]" /> {dept} Department Group
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {pps.map((pp: any) => (
                        <div key={pp.id} className="bg-slate-50 dark:bg-[#1A1A1D] border border-slate-200 dark:border-[#2A2A2D] rounded-lg p-4 flex flex-col justify-between group hover:border-[#F27D26] transition-colors">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <span className="px-2 py-1 bg-amber-500/10 text-[#F27D26] text-xs font-mono font-bold rounded">
                                {pp.course_code}
                              </span>
                              <span className="text-[10px] uppercase font-bold text-slate-400 border border-slate-200 dark:border-[#333] px-1.5 py-0.5 rounded">
                                {pp.links?.length || 0} Links
                              </span>
                            </div>
                            <h4 className="font-semibold text-sm text-slate-900 dark:text-white line-clamp-2">{pp.title}</h4>
                            <div className="mt-3 space-y-1">
                              {pp.links?.slice(0, 2).map((l: any, i: number) => (
                                <p key={i} className="text-[10px] text-slate-500 font-mono truncate">&bull; {l.title}</p>
                              ))}
                              {pp.links?.length > 2 && <p className="text-[10px] text-slate-400 italic">+{pp.links.length - 2} more links</p>}
                            </div>
                          </div>
                          <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-200 dark:border-[#2A2A2D]">
                            <button onClick={() => handleEditPastPaper(pp)} className="text-xs text-slate-500 hover:text-[#F27D26] transition-colors">Edit</button>
                            <button onClick={() => handleDeletePastPaper(pp.id, pp.title)} className="text-xs text-slate-500 hover:text-rose-500 transition-colors">Delete</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- QUIZZES TAB --- */}
      {activeTab === 'quizzes' && (
        <div className="space-y-4 animate-in fade-in duration-300 relative">

          {/* TIER 1: SUBJECT LIST VIEW */}
          {!selectedQuizSubject && (
            <>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Quiz Subjects</h2>
                  <Link href="/quizzes" target="_blank" className="text-xs text-[#F59E0B] hover:underline flex items-center gap-1 bg-amber-50 dark:bg-amber-500/10 px-2 py-1 rounded">
                    Check on Frontend <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
                <ActionButton variant="primary" onClick={() => setIsQuizModalOpen(true)}>
                  <Upload className="w-3.5 h-3.5" /> Import Quizzes
                </ActionButton>
              </div>

              <div className="relative w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3" />
                <input
                  type="text"
                  placeholder="Search subjects (e.g., CS101)..."
                  value={quizSearch}
                  onChange={(e) => setQuizSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#F59E0B] shadow-sm transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                {filteredSubjects.length === 0 && !loadingQuizzes ? (
                  <div className="col-span-full p-8 text-center text-slate-500 bg-white dark:bg-[#121214] rounded-xl border border-dashed border-slate-300 dark:border-[#333]">
                    No subjects found. Import some quizzes to get started!
                  </div>
                ) : (
                  filteredSubjects.map(subject => {
                    const count = quizzes.filter(q => q.courseCode === subject).length;
                    return (
                      <div
                        key={subject}
                        onClick={() => { setSelectedQuizSubject(subject); setQuizSearch(''); }}
                        className="group bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] p-5 rounded-xl shadow-xs hover:shadow-md hover:border-[#F59E0B]/50 cursor-pointer transition-all active:scale-[0.98]"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className="p-2.5 bg-amber-50 dark:bg-[#F59E0B]/10 rounded-lg text-[#F59E0B]">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <span className="px-2.5 py-1 bg-slate-100 dark:bg-[#1C1C1F] text-slate-600 dark:text-slate-400 text-[10px] font-mono rounded-full font-bold">
                            {count} {count === 1 ? 'Question' : 'Questions'}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold font-mono text-slate-900 dark:text-white group-hover:text-[#F59E0B] transition-colors">
                          <HighlightText text={subject} highlight={quizSearch} />
                        </h3>
                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                          Click to view all questions <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity -ml-1 group-hover:ml-0" />
                        </p>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}

          {/* TIER 2: QUIZ DETAIL VIEW */}
          {selectedQuizSubject && (
            <>
              {/* STICKY HEADER */}
              <div className="sticky top-0 z-10 bg-slate-50/90 dark:bg-[#0A0A0B]/90 backdrop-blur-md pt-2 pb-4 -mx-6 px-6 sm:-mx-8 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-[#2A2A2D]">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => { setSelectedQuizSubject(null); setQuizSearch(''); }}
                    className="p-2 hover:bg-slate-200 dark:hover:bg-[#1C1C1F] rounded-full transition-colors text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span className="text-[#F59E0B]">{selectedQuizSubject}</span> Questions
                    </h2>
                    <p className="text-[10px] text-slate-500 font-mono uppercase mt-0.5">Managing {filteredQuizzes.length} entries</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      placeholder="Search questions..."
                      value={quizSearch}
                      onChange={(e) => setQuizSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#1C1C1F] border border-slate-300 dark:border-[#333] rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F59E0B] shadow-sm"
                    />
                  </div>
                  <ActionButton variant="primary" onClick={() => { setIsQuizModalOpen(true); setQuizCourseCode(selectedQuizSubject); }}>
                    <Plus className="w-3.5 h-3.5" />
                  </ActionButton>
                </div>
              </div>

              {/* TABLE */}
              <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-xl overflow-hidden shadow-sm mt-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 dark:bg-[#1A1A1D] text-slate-500 dark:text-[#555] font-mono border-b border-slate-200 dark:border-[#2A2A2D]">
                      <tr>
                        <th className="p-4 w-1/2">QUESTION</th>
                        <th className="p-4 w-5/12">OPTIONS</th>
                        <th className="p-4 w-1/12 text-right">ACTION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-[#1F1F22]">
                      {filteredQuizzes.length === 0 ? (
                        <tr><td colSpan={3} className="p-8 text-center text-slate-400 italic">No questions found matching your search.</td></tr>
                      ) : filteredQuizzes.map(quiz => (
                        <tr key={quiz.id} className="hover:bg-slate-50 dark:hover:bg-[#1C1C1F] transition-colors group">
                          <td className="p-4 font-sans font-medium text-slate-900 dark:text-white align-top">
                            <HighlightText text={quiz.question} highlight={quizSearch} />
                          </td>
                          <td className="p-4 text-slate-500 align-top">
                            <div className="flex flex-col gap-1.5 text-[11px]">
                              {quiz.options.map((opt: string, i: number) => (
                                <span key={i} className={`flex items-start gap-2 ${i === quiz.correct ? 'text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-500/10 p-1.5 rounded' : 'p-1.5'}`}>
                                  {i === quiz.correct ? <CheckSquare className="w-3.5 h-3.5 shrink-0 mt-0.5" /> : <span className="w-3.5 h-3.5 shrink-0 inline-block border border-slate-300 dark:border-[#444] rounded-sm mt-0.5" />}
                                  {opt}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="p-4 text-right align-top">
                            <button onClick={() => handleDeleteQuiz(quiz.id)} className="text-slate-400 hover:text-rose-500 p-2 rounded-md hover:bg-rose-50 dark:hover:bg-rose-500/10 opacity-0 group-hover:opacity-100 transition-all">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* --- MODALS --- */}
      {isCourseModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg p-6 w-full max-w-md shadow-xl">
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Create New Course</h2>
            <form onSubmit={handleAddCourse} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">COURSE CODE</label>
                <input required value={courseCode} onChange={e => setCourseCode(e.target.value)} className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#A855F7]" />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">COURSE TITLE</label>
                <input required value={courseName} onChange={e => setCourseName(e.target.value)} className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#A855F7]" />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">DIFFICULTY</label>
                <select value={courseDifficulty} onChange={e => setCourseDifficulty(e.target.value)} className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none">
                  <option>Basic</option><option>Medium</option><option>Hard</option><option>Advanced</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsCourseModalOpen(false)} className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-white">Cancel</button>
                <ActionButton type="submit" loading={isCourseSubmitting} variant="purple">Publish Course</ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {isMaterialModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg p-6 w-full max-w-md shadow-xl">
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{editingMaterialId ? 'Edit Study Material' : 'Add Study Material'}</h2>
            <form onSubmit={handleAddMaterial} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">COURSE CODE</label>
                <input required value={matCourseCode} onChange={e => setMatCourseCode(e.target.value)} className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#14B8A6]" />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">GROUPING / DEPARTMENT</label>
                <input
                  list="departments-list"
                  value={matDepartment}
                  onChange={e => setMatDepartment(e.target.value)}
                  placeholder="e.g. CS, MGT (Select existing or type new)"
                  className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#14B8A6]"
                />
                <datalist id="departments-list">
                  {Object.keys(groupedAdminMaterials).map(dept => (
                    <option key={dept} value={dept} />
                  ))}
                </datalist>
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">TITLE</label>
                <input required value={matTitle} onChange={e => setMatTitle(e.target.value)} className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#14B8A6]" />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">GOOGLE DRIVE LINK / ID</label>
                <input required value={matDriveLink} onChange={e => setMatDriveLink(e.target.value)} className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#14B8A6]" />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => { setIsMaterialModalOpen(false); resetMaterialForm(); }} className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-white">Cancel</button>
                <ActionButton type="submit" loading={isMaterialSubmitting} variant="teal">{editingMaterialId ? 'Update Material' : 'Save Material'}</ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {isPPModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg p-6 w-full max-w-2xl shadow-xl max-h-[90vh] flex flex-col">
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white shrink-0">{editingPPId ? 'Edit Past Papers' : 'Add Past Papers'}</h2>
            <form onSubmit={handleAddPastPaper} className="space-y-4 overflow-y-auto pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">COURSE CODE</label>
                  <input required value={ppCourseCode} onChange={e => setPPCourseCode(e.target.value)} className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]" />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">GROUPING / DEPARTMENT</label>
                  <input
                    list="departments-list"
                    value={ppDepartment}
                    onChange={e => setPPDepartment(e.target.value)}
                    placeholder="e.g. CS (Auto-generated)"
                    className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">COLLECTION TITLE</label>
                <input required value={ppTitle} onChange={e => setPPTitle(e.target.value)} placeholder="e.g. Midterm & Final Term Papers" className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]" />
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-[#2A2A2D]">
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-xs font-mono text-slate-500 dark:text-[#888]">ATTACHED LINKS ({ppLinks.length})</label>
                  <button type="button" onClick={addPPLink} className="text-xs text-[#F27D26] hover:underline font-semibold">+ Add Link</button>
                </div>
                <div className="space-y-3">
                  {ppLinks.map((link, index) => (
                    <div key={index} className="flex gap-2 items-start bg-slate-50 dark:bg-[#1A1A1D] p-3 rounded border border-slate-200 dark:border-[#2A2A2D]">
                      <div className="flex-1 space-y-2">
                        <input required value={link.title} onChange={e => updatePPLink(index, 'title', e.target.value)} placeholder="Link Title (e.g. Midterm 2023)" className="w-full bg-white dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]" />
                        <input required value={link.url} onChange={e => updatePPLink(index, 'url', e.target.value)} placeholder="Google Drive / File URL" className="w-full bg-white dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]" />
                      </div>
                      {ppLinks.length > 1 && (
                        <button type="button" onClick={() => removePPLink(index)} className="mt-1 text-slate-400 hover:text-rose-500 transition-colors p-1">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 shrink-0">
                <button type="button" onClick={() => { setIsPPModalOpen(false); resetPPForm(); }} className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-white">Cancel</button>
                <ActionButton type="submit" loading={isPPSubmitting} variant="primary">{editingPPId ? 'Update Past Papers' : 'Save Past Papers'}</ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {isBulkLinkModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg p-6 w-full max-w-2xl shadow-xl max-h-[90vh] flex flex-col">
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white shrink-0">Bulk Add Links</h2>
            <form onSubmit={handleBulkLinksSubmit} className="space-y-4 overflow-y-auto pr-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">COURSE CODE</label>
                  <input 
                    required 
                    list="bulk-courses-list"
                    value={bulkCourseCode} 
                    onChange={e => setBulkCourseCode(e.target.value)} 
                    placeholder="e.g. CS201"
                    className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]" 
                  />
                  <datalist id="bulk-courses-list">
                    {courses.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
                    {pastPapers.map(pp => <option key={pp.course_code} value={pp.course_code}>{pp.title}</option>)}
                  </datalist>
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">FILE TYPE / CATEGORY</label>
                  <select 
                    value={bulkLinkType} 
                    onChange={e => setBulkLinkType(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26]"
                  >
                    <option value="Midterm">Midterm Preparation</option>
                    <option value="Final Term">Final Term Mega File</option>
                    <option value="Current Midterm">Current Midterm Submission</option>
                    <option value="Current Final">Current Final Submission</option>
                    <option value="General">General / Others</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">LINKS (Comma separated or line breaks)</label>
                <textarea
                  required
                  value={bulkLinksText}
                  onChange={e => setBulkLinksText(e.target.value)}
                  placeholder="https://drive.google.com/...&#10;https://drive.google.com/..."
                  className="w-full h-40 bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F27D26] font-mono"
                />
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 shrink-0">
                <button type="button" onClick={() => setIsBulkLinkModalOpen(false)} className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-white">Cancel</button>
                <ActionButton type="submit" loading={isBulkSubmitting} variant="primary">Add Links</ActionButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {isQuizModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#121214] border border-slate-200 dark:border-[#1F1F22] rounded-lg p-6 w-full max-w-2xl shadow-xl">
            <h2 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Auto-Generate & Import Quizzes</h2>
            <div className="space-y-4">
              <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 p-3 rounded-lg text-sm text-amber-800 dark:text-amber-200">
                <strong>Instructions:</strong> You can paste raw text or upload a <strong>.md</strong> or <strong>.txt</strong> file.
                For best results, use ChatGPT to generate a Markdown quiz using standard checkboxes (- [x] for correct).
                If you paste raw text, our heuristic algorithm will attempt to generate Fill-in-the-Blank questions. PDFs must be converted to text first.
              </div>

              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">COURSE CODE</label>
                  <input required value={quizCourseCode} onChange={e => setQuizCourseCode(e.target.value)} placeholder="e.g. CS101" className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F59E0B]" />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">UPLOAD FILE (.MD, .TXT)</label>
                  <input type="file" accept=".md,.txt,.pdf" onChange={handleFileUpload} className="w-full bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F59E0B]" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-500 dark:text-[#888] mb-1">TEXT OR MARKDOWN CONTENT</label>
                <textarea
                  value={pastedText}
                  onChange={e => setPastedText(e.target.value)}
                  placeholder="Paste your text or Markdown quiz here..."
                  className="w-full h-48 bg-slate-50 dark:bg-[#0A0A0B] border border-slate-300 dark:border-[#333] rounded px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#F59E0B] font-mono"
                />
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button type="button" onClick={() => setIsQuizModalOpen(false)} className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-white">Cancel</button>
                <ActionButton onClick={handleParseAndSaveQuizzes} loading={isParsing} variant="primary">Parse & Import</ActionButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EducationPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500">Loading Dashboard...</div>}>
      <EducationContent />
    </Suspense>
  );
}
