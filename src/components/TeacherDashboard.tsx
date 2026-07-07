/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { QuizSession } from '../types';
import { fetchAllSubmissions } from '../services/db';
import { Search, Filter, ArrowUpDown, Download, CheckCircle, ShieldAlert, BookOpen, Users, Award, TrendingUp, X, LogOut, Trash2 } from 'lucide-react';

interface TeacherDashboardProps {
  onClose: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ onClose }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [password, setPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  
  const [sessions, setSessions] = useState<QuizSession[]>([]);
  const [filteredSessions, setFilteredSessions] = useState<QuizSession[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Custom modal/popup states to avoid window.alert and window.confirm
  const [showClearConfirm, setShowClearConfirm] = useState<boolean>(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState<string | null>(null);

  // Filter & Search states
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');

  // Load submissions once authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  // Handle Filtering & Sorting
  useEffect(() => {
    let result = [...sessions];

    // Search by Student Name
    if (searchTerm.trim() !== '') {
      result = result.filter(s => 
        s.studentInfo.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by Grade
    if (selectedGrade !== 'all') {
      result = result.filter(s => s.studentInfo.grade === selectedGrade);
    }

    // Filter by Class/Section
    if (selectedClass !== 'all') {
      result = result.filter(s => s.studentInfo.class === selectedClass);
    }

    // Sorting
    if (sortBy === 'newest') {
      result.sort((a, b) => {
        const dateA = new Date(`${a.date.replace(/\//g, '-')} ${a.time.split(' ')[0]}`);
        const dateB = new Date(`${b.date.replace(/\//g, '-')} ${b.time.split(' ')[0]}`);
        return dateB.getTime() - dateA.getTime();
      });
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => {
        const dateA = new Date(`${a.date.replace(/\//g, '-')} ${a.time.split(' ')[0]}`);
        const dateB = new Date(`${b.date.replace(/\//g, '-')} ${b.time.split(' ')[0]}`);
        return dateA.getTime() - dateB.getTime();
      });
    } else if (sortBy === 'highest-score') {
      result.sort((a, b) => b.percentage - a.percentage);
    } else if (sortBy === 'lowest-score') {
      result.sort((a, b) => a.percentage - b.percentage);
    } else if (sortBy === 'student-name') {
      result.sort((a, b) => a.studentInfo.name.localeCompare(b.studentInfo.name, 'ar'));
    }

    setFilteredSessions(result);
  }, [sessions, searchTerm, selectedGrade, selectedClass, sortBy]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchAllSubmissions();
      setSessions(data);
    } catch (error) {
      console.error("Error loading submissions: ", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Default master password specified as el-deeb-math
    if (password === 'el-deeb-math') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('كلمة المرور غير صحيحة! يرجى المحاولة مرة أخرى.');
    }
  };

  // Extract unique grades and classes for dropdown filters
  const gradesList = Array.from(new Set(sessions.map(s => s.studentInfo.grade)));
  const classesList = Array.from(new Set(sessions.map(s => s.studentInfo.class)));

  // Statistics calculation
  const totalSubmissions = sessions.length;
  const avgPercentage = totalSubmissions > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + s.percentage, 0) / totalSubmissions) 
    : 0;
  
  const successRate = totalSubmissions > 0
    ? Math.round((sessions.filter(s => s.percentage >= 60).length / totalSubmissions) * 100)
    : 0;

  // Grade distributions for stats
  const excelCount = sessions.filter(s => s.performanceLevel === 'Excellent').length;
  const vGoodCount = sessions.filter(s => s.performanceLevel === 'VeryGood').length;
  const goodCount = sessions.filter(s => s.performanceLevel === 'Good').length;
  const needsImpCount = sessions.filter(s => s.performanceLevel === 'NeedsImprovement').length;

  // CSV Export system
  const handleExportCSV = () => {
    if (sessions.length === 0) return;

    // BOM character to enforce correct UTF-8 loading in Excel
    let csvContent = '\uFEFF';
    csvContent += 'الاسم بالكامل,الصف الدراسي,الفصل,رقم الجلوس,الدرجة,إجمالي الأسئلة,النسبة المئوية,التقدير,التاريخ,الوقت,رقم الشهادة\n';

    sessions.forEach(s => {
      const row = [
        `"${s.studentInfo.name.replace(/"/g, '""')}"`,
        `"${s.studentInfo.grade.replace(/"/g, '""')}"`,
        `"${s.studentInfo.class.replace(/"/g, '""')}"`,
        `"${(s.studentInfo.seatNumber || '').replace(/"/g, '""')}"`,
        s.score,
        s.totalQuestions,
        `${s.percentage}%`,
        s.performanceLevel === 'Excellent' ? 'ممتاز' :
        s.performanceLevel === 'VeryGood' ? 'جيد جداً' :
        s.performanceLevel === 'Good' ? 'جيد' : 'يحتاج تحسين',
        s.date,
        s.time,
        s.id
      ];
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `نتائج_اختبار_الرياضيات_${new Date().toLocaleDateString('en-US')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleClearHistory = () => {
    setShowClearConfirm(true);
  };

  const confirmClearHistory = () => {
    localStorage.removeItem('math_quiz_submissions_v1');
    setSessions([]);
    setShowClearConfirm(false);
    setShowSuccessAlert('تم إفراغ سجل الطلاب المحلي بنجاح.');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0A0C1B] flex items-center justify-center p-4 antialiased relative overflow-hidden">
        {/* Decorative backgrounds */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px]"></div>
        </div>

        {/* Decorative math symbols in background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5 z-0">
          <div className="absolute top-[10%] left-[5%] font-mono text-9xl text-white select-none">∑</div>
          <div className="absolute bottom-[20%] right-[10%] font-mono text-[12rem] text-white select-none">√</div>
          <div className="absolute top-[40%] right-[15%] font-mono text-9xl text-white select-none">∫</div>
        </div>

        <div className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-[40px] p-8 shadow-2xl border border-white/10 z-10 relative">
          <div className="flex flex-col items-center mb-6">
            <div className="p-4 bg-blue-500/10 rounded-full border border-blue-500/30 mb-4 animate-pulse">
              <ShieldAlert className="w-10 h-10 text-blue-400" />
            </div>
            <h1 className="text-2xl font-black text-white text-center tracking-tight bg-clip-text text-transparent bg-gradient-to-l from-white to-blue-200">بوابة المعلم الخاصة</h1>
            <p className="text-white/60 text-sm mt-2 text-center leading-relaxed">
              يرجى إدخال كلمة المرور السرية لمشاهدة نتائج الطلاب والإحصائيات
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5" style={{ direction: 'rtl' }}>
            <div>
              <label className="block text-white/80 text-sm font-bold mb-2">كلمة المرور *</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة المرور السرية للمعلم"
                className="w-full bg-white/5 text-white rounded-2xl py-3.5 px-4 text-center border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-white/20 text-lg"
              />
              <p className="text-white/40 text-xs mt-2 text-center leading-relaxed">
                تلميح للمعلم: كلمة المرور الافتراضية هي <code className="text-white/60 bg-white/5 px-1 py-0.5 rounded font-mono select-all">el-deeb-math</code>
              </p>
            </div>

            {authError && (
              <div className="p-3.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl text-sm text-center leading-relaxed">
                {authError}
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white py-3.5 px-4 rounded-2xl font-bold transition-all shadow-lg hover:shadow-blue-500/20 active:scale-95 text-center cursor-pointer"
              >
                دخول لوحة التحكم
              </button>
              <button
                type="button"
                onClick={onClose}
                className="bg-white/5 hover:bg-white/10 text-white py-3.5 px-5 rounded-2xl font-bold transition-all active:scale-95 cursor-pointer border border-white/10"
              >
                العودة
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0C1B] text-white flex flex-col antialiased relative overflow-hidden" style={{ direction: 'rtl' }}>
      
      {/* Decorative background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]"></div>
      </div>

      {/* Dashboard Navbar */}
      <header className="bg-white/5 backdrop-blur-md border-b border-white/10 py-4 px-6 sticky top-0 z-50 relative">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 rounded-xl border border-blue-500/20 text-blue-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                لوحة تحكم المعلم
                <span className="text-xs bg-blue-500/20 text-blue-300 font-medium px-2 py-0.5 rounded-full border border-blue-500/20">إحصائيات الطلاب</span>
              </h1>
              <p className="text-xs text-white/50 mt-0.5">إعداد وتوجيه أ. محمد الديب</p>
            </div>
          </div>

          <div className="flex gap-2.5">
            {sessions.length > 0 && (
              <button
                onClick={handleExportCSV}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-sm px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer hover:shadow-lg hover:shadow-blue-500/10 active:scale-95"
              >
                <Download className="w-4 h-4" />
                تصدير النتائج (CSV)
              </button>
            )}
            
            <button
              onClick={() => setIsAuthenticated(false)}
              className="bg-white/5 hover:bg-white/10 text-white px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer border border-white/10"
            >
              <LogOut className="w-4 h-4" />
              خروج المعلم
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8 z-10 relative">

        {/* STATS OVERVIEW CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white/5 rounded-3xl p-4 sm:p-6 border border-white/10 flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-white/60">إجمالي المشاركات</p>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">{totalSubmissions} طالب</h3>
            </div>
          </div>

          <div className="bg-white/5 rounded-3xl p-4 sm:p-6 border border-white/10 flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-white/60">متوسط الدرجات</p>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">{avgPercentage}%</h3>
            </div>
          </div>

          <div className="bg-white/5 rounded-3xl p-4 sm:p-6 border border-white/10 flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-white/60">نسبة النجاح (≥60%)</p>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">{successRate}%</h3>
            </div>
          </div>

          <div className="bg-white/5 rounded-3xl p-4 sm:p-6 border border-white/10 flex items-center gap-4">
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-white/60">الممتازون (ممتاز)</p>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">{excelCount} طلاب</h3>
            </div>
          </div>
        </div>

        {/* VISUAL ANALYTICS (SVG-based native responsive graphs) */}
        {totalSubmissions > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Grade Distribution Bar Chart */}
            <div className="bg-white/5 rounded-3xl p-5 border border-white/10 col-span-1 md:col-span-2 space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                توزيع تقديرات الطلاب الرياضية
              </h2>
              
              <div className="h-60 flex items-end justify-between px-6 pt-8 pb-2">
                {/* Excellent bar */}
                <div className="flex flex-col items-center gap-2 flex-1 group">
                  <span className="text-xs font-semibold text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">{excelCount}</span>
                  <div 
                    style={{ height: `${totalSubmissions > 0 ? (excelCount / totalSubmissions) * 140 : 0}px` }}
                    className="w-12 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-lg transition-all duration-700 min-h-[4px]"
                  ></div>
                  <span className="text-xs font-semibold text-emerald-400 mt-1">ممتاز</span>
                  <span className="text-[10px] text-white/40">{totalSubmissions > 0 ? Math.round((excelCount / totalSubmissions) * 100) : 0}%</span>
                </div>

                {/* Very Good bar */}
                <div className="flex flex-col items-center gap-2 flex-1 group">
                  <span className="text-xs font-semibold text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">{vGoodCount}</span>
                  <div 
                    style={{ height: `${totalSubmissions > 0 ? (vGoodCount / totalSubmissions) * 140 : 0}px` }}
                    className="w-12 bg-gradient-to-t from-blue-600 to-indigo-400 rounded-t-lg transition-all duration-700 min-h-[4px]"
                  ></div>
                  <span className="text-xs font-semibold text-indigo-400 mt-1">جيد جداً</span>
                  <span className="text-[10px] text-white/40">{totalSubmissions > 0 ? Math.round((vGoodCount / totalSubmissions) * 100) : 0}%</span>
                </div>

                {/* Good bar */}
                <div className="flex flex-col items-center gap-2 flex-1 group">
                  <span className="text-xs font-semibold text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">{goodCount}</span>
                  <div 
                    style={{ height: `${totalSubmissions > 0 ? (goodCount / totalSubmissions) * 140 : 0}px` }}
                    className="w-12 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg transition-all duration-700 min-h-[4px]"
                  ></div>
                  <span className="text-xs font-semibold text-blue-400 mt-1">جيد</span>
                  <span className="text-[10px] text-white/40">{totalSubmissions > 0 ? Math.round((goodCount / totalSubmissions) * 100) : 0}%</span>
                </div>

                {/* Needs Improvement bar */}
                <div className="flex flex-col items-center gap-2 flex-1 group">
                  <span className="text-xs font-semibold text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">{needsImpCount}</span>
                  <div 
                    style={{ height: `${totalSubmissions > 0 ? (needsImpCount / totalSubmissions) * 140 : 0}px` }}
                    className="w-12 bg-gradient-to-t from-rose-600 to-rose-400 rounded-t-lg transition-all duration-700 min-h-[4px]"
                  ></div>
                  <span className="text-xs font-semibold text-rose-400 mt-1">يحتاج تحسين</span>
                  <span className="text-[10px] text-white/40">{totalSubmissions > 0 ? Math.round((needsImpCount / totalSubmissions) * 100) : 0}%</span>
                </div>
              </div>
            </div>

            {/* Success Circle Chart */}
            <div className="bg-white/5 rounded-3xl p-5 border border-white/10 flex flex-col justify-between space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                معدل اجتياز الاختبار
              </h2>
              
              <div className="relative flex items-center justify-center h-44">
                {/* SVG Circular Ring representing success vs failure */}
                <svg className="w-36 h-36 transform -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r="58"
                    stroke="rgba(255,255,255,0.05)"
                    strokeWidth="12"
                    fill="transparent"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r="58"
                    stroke="#10b981"
                    strokeWidth="12"
                    fill="transparent"
                    strokeDasharray={364.4}
                    strokeDashoffset={364.4 - (364.4 * successRate) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                
                <div className="absolute text-center">
                  <span className="text-3xl font-black text-white">{successRate}%</span>
                  <p className="text-[11px] text-white/50 mt-0.5">نسبة الاجتياز</p>
                </div>
              </div>

              <div className="flex justify-around text-xs border-t border-white/10 pt-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="text-white/60">ناجح: {sessions.filter(s => s.percentage >= 60).length}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/10"></span>
                  <span className="text-white/60">لم يوفق: {sessions.filter(s => s.percentage < 60).length}</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* SUBMISSIONS LIST & CONTROLS */}
        <div className="bg-white/5 rounded-[32px] border border-white/10 overflow-hidden shadow-xl">
          
          {/* Header Controls */}
          <div className="p-5 bg-white/5 border-b border-white/10 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-400" />
              سجل تسليمات الطلاب ({filteredSessions.length})
            </h2>

            {/* Controls panel */}
            <div className="flex flex-wrap sm:flex-nowrap gap-2.5">
              
              {/* Search Bar */}
              <div className="relative flex-1 sm:flex-initial min-w-[200px]">
                <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  placeholder="ابحث باسم الطالب..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-3 pr-10 text-sm text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>

              {/* Grade Filter */}
              {gradesList.length > 0 && (
                <div className="relative">
                  <select
                    value={selectedGrade}
                    onChange={(e) => setSelectedGrade(e.target.value)}
                    className="appearance-none bg-[#0F1123] border border-white/10 rounded-xl py-2 pl-8 pr-4 text-sm text-white/80 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                  >
                    <option value="all">كل الصفوف</option>
                    {gradesList.map((g, i) => (
                      <option key={i} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Class Filter */}
              {classesList.length > 0 && (
                <div className="relative">
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="appearance-none bg-[#0F1123] border border-white/10 rounded-xl py-2 pl-8 pr-4 text-sm text-white/80 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                  >
                    <option value="all">كل الفصول</option>
                    {classesList.map((c, i) => (
                      <option key={i} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Sort selector */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-[#0F1123] border border-white/10 rounded-xl py-2 pl-8 pr-4 text-sm text-white/80 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer"
                >
                  <option value="newest">الأحدث تسليماً</option>
                  <option value="oldest">الأقدم تسليماً</option>
                  <option value="highest-score">الأعلى درجة</option>
                  <option value="lowest-score">الأقل درجة</option>
                  <option value="student-name">أبجدياً بالاسم</option>
                </select>
              </div>

            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-16 flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-white/60 text-sm">جاري تحميل سجل النتائج...</p>
              </div>
            ) : filteredSessions.length === 0 ? (
              <div className="p-16 text-center text-white/40">
                <ShieldAlert className="w-12 h-12 text-white/20 mx-auto mb-3" />
                <p className="font-semibold text-white/60">لا توجد نتائج مطابقة لخيارات البحث الحالية</p>
                <p className="text-xs text-white/30 mt-1">عند تسليم الطلاب للاختبار، ستظهر سجلاتهم والتقديرات والشهادات الصادرة هنا فورا.</p>
              </div>
            ) : (
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-white/5 text-white/60 text-xs font-semibold border-b border-white/10">
                    <th className="py-4 px-5">اسم الطالب(ة)</th>
                    <th className="py-4 px-5">الصف والفرع</th>
                    <th className="py-4 px-5">الفصل الدراسي</th>
                    <th className="py-4 px-5">رقم الجلوس</th>
                    <th className="py-4 px-5">الدرجة الحاصل عليها</th>
                    <th className="py-4 px-5">النسبة والتقدير</th>
                    <th className="py-4 px-5">تاريخ ووقت التسليم</th>
                    <th className="py-4 px-5 text-center">كود الشهادة ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {filteredSessions.map((session) => (
                    <tr key={session.id} className="hover:bg-white/5 transition-all">
                      <td className="py-4 px-5 font-semibold text-white">{session.studentInfo.name}</td>
                      <td className="py-4 px-5 text-white/80">{session.studentInfo.grade}</td>
                      <td className="py-4 px-5 text-white/80">{session.studentInfo.class}</td>
                      <td className="py-4 px-5 font-mono text-white/60">{session.studentInfo.seatNumber || '-'}</td>
                      <td className="py-4 px-5 font-mono font-bold text-white">
                        <span className="text-blue-400">{session.score}</span> / {session.totalQuestions}
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-semibold text-white">{session.percentage}%</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            session.performanceLevel === 'Excellent' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                            session.performanceLevel === 'VeryGood' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                            session.performanceLevel === 'Good' ? 'bg-blue-500/10 text-blue-300 border border-blue-500/20' :
                            'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          }`}>
                            {session.performanceLevel === 'Excellent' ? 'ممتاز' :
                             session.performanceLevel === 'VeryGood' ? 'جيد جداً' :
                             session.performanceLevel === 'Good' ? 'جيد' : 'يحتاج تحسين'}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-white/50 text-xs">
                        <div className="flex flex-col">
                          <span>{session.date}</span>
                          <span className="text-[10px] mt-0.5 opacity-60">{session.time}</span>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-center font-mono text-white/40 text-xs hover:text-blue-400 transition-colors select-all">
                        {session.id}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Clear History Panel if local items exist */}
          {sessions.length > 0 && (
            <div className="p-4 bg-white/5 border-t border-white/10 flex justify-between items-center text-xs text-white/40">
              <span>سيتم الاحتفاظ بالبيانات تلقائياً في المتصفح والشبكة السحابية.</span>
              <button
                onClick={handleClearHistory}
                className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1 border border-transparent hover:border-rose-500/10"
              >
                <Trash2 className="w-3.5 h-3.5" />
                حذف السجل المحلي
              </button>
            </div>
          )}

        </div>

      </main>

      {/* Footer info bar */}
      <footer className="py-6 border-t border-white/10 text-center text-xs text-white/40 mt-auto bg-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <p>لوحة التحكم مؤمنة ومصممة خصيصاً لتقييمات الرياضيات لمجموعات الأستاذ محمد الديب.</p>
          <p className="font-mono text-[10px] text-white/20">ID: {sessionStorage.getItem('teacher_session') || 'SECURED'}</p>
        </div>
      </footer>

      {/* CUSTOM OVERLAY MODAL: CONFIRM CLEAR HISTORY */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-[100] animate-fade-in" style={{ direction: 'rtl' }}>
          <div className="bg-[#12152a] border border-white/15 rounded-[32px] p-6 sm:p-8 max-w-md w-full text-center space-y-6 shadow-2xl relative overflow-hidden">
            <div className="w-14 h-14 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <Trash2 className="w-7 h-7" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">تأكيد حذف البيانات</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                هل أنت متأكد من رغبتك في حذف جميع نتائج الطلاب المسجلة محلياً؟
                <span className="block mt-1 text-rose-400 font-semibold">🚨 هذا الإجراء نهائي ولا يمكن التراجع عنه مطلقاً!</span>
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={confirmClearHistory}
                className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg active:scale-95 cursor-pointer"
              >
                نعم، احذف الكل
              </button>
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 bg-white/5 hover:bg-white/10 text-white font-semibold py-3 px-4 rounded-xl transition-all border border-white/10 active:scale-95 cursor-pointer"
              >
                إلغاء التراجع
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CUSTOM OVERLAY MODAL: SUCCESS ALERT */}
      {showSuccessAlert && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[100]" style={{ direction: 'rtl' }}>
          <div className="bg-[#12152a] border border-white/15 rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-6 h-6" />
            </div>
            <p className="text-sm text-white font-medium">{showSuccessAlert}</p>
            <button
              onClick={() => setShowSuccessAlert(null)}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 px-4 rounded-xl transition-all active:scale-95 cursor-pointer"
            >
              موافق
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
