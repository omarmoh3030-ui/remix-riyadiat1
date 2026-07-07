/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { StudentInfo, QuizConfig, QuizSession } from './types';
import { StudentForm } from './components/StudentForm';
import { MathQuiz } from './components/MathQuiz';
import { AchievementCertificate } from './components/AchievementCertificate';
import { ScoreSummary } from './components/ScoreSummary';
import { TeacherDashboard } from './components/TeacherDashboard';
import { GraduationCap, Award, BookOpen, Calculator, Sparkles, CheckCircle, BrainCircuit } from 'lucide-react';

type AppState = 'landing' | 'register' | 'quiz' | 'certificate' | 'summary' | 'teacher';

export default function App() {
  const [appState, setAppState] = useState<AppState>('landing');
  const [studentInfo, setStudentInfo] = useState<StudentInfo | null>(null);
  const [quizConfig, setQuizConfig] = useState<QuizConfig | null>(null);
  const [currentSession, setCurrentSession] = useState<QuizSession | null>(null);

  const [resumeData, setResumeData] = useState<any | null>(null);
  const [showResumeModal, setShowResumeModal] = useState<boolean>(false);

  // Check for any incomplete active quiz session on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('math_quiz_active_progress_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.studentInfo && parsed.config && parsed.questions?.length > 0) {
          setResumeData(parsed);
          setShowResumeModal(true);
        }
      }
    } catch (e) {
      console.error("Failed to load saved progress:", e);
    }
  }, []);

  const handleResumeQuiz = () => {
    if (resumeData) {
      setStudentInfo(resumeData.studentInfo);
      setQuizConfig(resumeData.config);
      setAppState('quiz');
      setShowResumeModal(false);
    }
  };

  const handleDiscardSavedQuiz = () => {
    localStorage.removeItem('math_quiz_active_progress_v1');
    setResumeData(null);
    setShowResumeModal(false);
  };

  const handleStartRegister = () => {
    setAppState('register');
  };

  const handleStartQuiz = (info: StudentInfo, config: QuizConfig) => {
    setStudentInfo(info);
    setQuizConfig(config);
    setAppState('quiz');
  };

  const handleFinishQuiz = (session: QuizSession) => {
    setCurrentSession(session);
    if (session.percentage >= 60) {
      setAppState('certificate');
    } else {
      setAppState('summary');
    }
  };

  const handleRetake = () => {
    if (studentInfo && quizConfig) {
      setAppState('quiz');
    } else {
      setAppState('register');
    }
  };

  const handleGoHome = () => {
    setStudentInfo(null);
    setQuizConfig(null);
    setCurrentSession(null);
    setAppState('landing');
  };

  return (
    <div className="min-h-screen bg-[#0A0C1B] text-white overflow-x-hidden relative flex flex-col justify-between selection:bg-blue-500 selection:text-white" style={{ direction: 'rtl' }}>
      
      {/* DECORATIVE FLOATING MATH ELEMENTS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        <div className="absolute top-10 right-[15%] text-[120px] font-serif text-white opacity-[0.06] blur-[1px] rotate-12" dir="ltr">x²</div>
        <div className="absolute bottom-20 left-[10%] text-[100px] font-serif text-white opacity-[0.06] blur-[2px] -rotate-12" dir="ltr">√π</div>
        <div className="absolute top-[40%] left-[5%] text-[80px] font-serif text-white opacity-[0.06] blur-[1px] rotate-45" dir="ltr">Σ</div>
        <div className="absolute bottom-[30%] right-[8%] text-[90px] font-serif text-white opacity-[0.06] blur-[1px] -rotate-6" dir="ltr">∫</div>
      </div>

      {/* SUBTLE BACKGROUND GRADIENTS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[100px]"></div>
      </div>

      {/* NAVIGATION / HEADER */}
      <nav className="w-full max-w-7xl mx-auto p-6 sm:p-8 flex justify-between items-center relative z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="font-bold text-xl text-white" dir="ltr">M</span>
          </div>
          <span className="text-lg font-medium tracking-wide text-blue-100/80">أكاديمية الديب التعليمية</span>
        </div>
        <div className="flex gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-white/60">
          <button onClick={handleGoHome} className="hover:text-white transition-colors cursor-pointer">الرئيسية</button>
          <button onClick={() => setAppState('teacher')} className="hover:text-white text-blue-400 transition-colors cursor-pointer font-bold">لوحة المعلم</button>
        </div>
      </nav>

      {/* RENDER ACTIVE SCREEN */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 z-10 relative">
        
        {appState === 'landing' && (
          <div className="max-w-4xl w-full text-center space-y-10 py-6 sm:py-10">
            
            {/* Elegant Hero Header Banner */}
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 font-bold px-4 py-1.5 rounded-full text-xs sm:text-sm shadow-inner animate-pulse">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>المنصة التعليمية للرياضيات التفاعلية</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight bg-clip-text text-transparent bg-gradient-to-l from-white to-blue-200">
                اختبار الرياضيات التفاعلي
              </h1>
              
              <div className="inline-block bg-white/5 rounded-2xl py-3 px-8 border border-white/10 shadow-xl backdrop-blur-sm">
                <p className="text-lg sm:text-xl font-extrabold text-blue-200">
                  إعداد وتوجيه 🎓 الأستاذ محمد الديب
                </p>
                <p className="text-xs text-white/50 mt-1 font-semibold">كبير معلمي الرياضيات بالوزارة</p>
              </div>
            </div>

            {/* FEATURES BENTO GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-right">
              
              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all space-y-2">
                <div className="p-3 bg-blue-500/15 text-blue-400 rounded-xl w-fit">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-base">منهجية دقيقة ومطابقة</h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  تغطي الأسئلة مواضيع الفترات الحقيقية، الجذور، العمليات وقوانين التحليل بالترتيب المدرسي.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all space-y-2">
                <div className="p-3 bg-purple-500/15 text-purple-400 rounded-xl w-fit">
                  <Calculator className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-base">صياغة رياضية صحيحة</h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  تنسيق مثالي للمعادلات والرموز Left-to-Right مع دعم الأرقام الإنجليزية والأشكال stacked.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all space-y-2">
                <div className="p-3 bg-emerald-500/15 text-emerald-400 rounded-xl w-fit">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-base">شهادات تفوق موثقة</h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  احصل على شهادتك الذهبية المطبوعة بصيغة PDF فوراً عند اجتياز الاختبار بنسبة 60% فأكثر.
                </p>
              </div>

            </div>

            {/* CURRICULUM OVERVIEW DETAILS CARD */}
            <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 text-right space-y-3 max-w-xl mx-auto">
              <h4 className="text-sm font-bold text-blue-300 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                الموضوعات المشمولة في التقييم:
              </h4>
              <ul className="text-xs sm:text-sm text-white/70 space-y-2 leading-relaxed">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span><strong>الوحدة الأولى:</strong> الأعداد الحقيقية، الفترات المغلقة والمفتوحة والعمليات عليها.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span><strong>الوحدة الثانية:</strong> تطبيقات الجذور التربيعية والتكعيبية، قوانين الأسس واختصار المقادير الجبرية.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span><strong>الجبر والتحليل:</strong> تحليل الفرق بين مربعين، مجموع مكعبين، والمقدار الثلاثي البسيط.</span>
                </li>
              </ul>
            </div>

            {/* CORE ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto pt-4">
              <button
                onClick={handleStartRegister}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-black py-4 px-8 rounded-2xl text-lg transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-blue-600/30 cursor-pointer flex items-center justify-center gap-2"
              >
                <GraduationCap className="w-5 h-5" />
                ابدأ التقييم وحفر شهادتك
              </button>

              <button
                onClick={() => setAppState('teacher')}
                className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold py-4 px-8 rounded-2xl text-base transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                بوابة المعلم السرية
              </button>
            </div>

            {/* Dynamic notice */}
            <p className="text-xs text-white/40 font-semibold select-none leading-none">
              الاختبار يتبع الخطة الزمنية للمناهج الإعدادية للترم الأول.
            </p>

          </div>
        )}

        {appState === 'register' && (
          <StudentForm 
            onStartQuiz={handleStartQuiz} 
            onOpenTeacherDashboard={() => setAppState('teacher')} 
          />
        )}

        {appState === 'quiz' && studentInfo && quizConfig && (
          <MathQuiz
            studentInfo={studentInfo}
            config={quizConfig}
            onFinishQuiz={handleFinishQuiz}
            onCancel={handleGoHome}
          />
        )}

        {appState === 'certificate' && currentSession && (
          <AchievementCertificate
            session={currentSession}
            onRetake={handleRetake}
            onGoHome={handleGoHome}
          />
        )}

        {appState === 'summary' && currentSession && (
          <ScoreSummary
            session={currentSession}
            onRetake={handleRetake}
            onGoHome={handleGoHome}
          />
        )}

        {appState === 'teacher' && (
          <TeacherDashboard 
            onClose={handleGoHome} 
          />
        )}

      </div>

      {/* CUSTOM RESUME QUIZ MODAL */}
      {showResumeModal && resumeData && (
        <div className="fixed inset-0 bg-[#060814]/85 backdrop-blur-md flex items-center justify-center p-4 z-[100] animate-fade-in" style={{ direction: 'rtl' }}>
          <div className="bg-[#12152a] border border-white/15 rounded-[32px] p-6 sm:p-8 max-w-md w-full text-center space-y-6 shadow-2xl relative overflow-hidden">
            
            {/* Ambient Background Glow inside the modal */}
            <div className="absolute top-[-50%] left-[-50%] w-[200px] h-[200px] bg-blue-600/20 rounded-full blur-[60px] pointer-events-none"></div>
            
            <div className="w-14 h-14 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full flex items-center justify-center mx-auto select-none">
              <BrainCircuit className="w-7 h-7 animate-pulse" />
            </div>
            
            <div className="space-y-2 relative z-10">
              <h3 className="text-xl font-black text-white">استكمال محاولة سابقة</h3>
              <p className="text-sm text-white/75 leading-relaxed">
                مرحباً يا بطل! لقد عثرنا على محاولة اختبار لم تكتمل للطالب:
              </p>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-right space-y-1.5 my-3">
                <p className="text-sm font-bold text-white flex items-center gap-1.5">
                  👤 الاسم: <span className="text-blue-300 font-extrabold">{resumeData.studentInfo.name}</span>
                </p>
                <p className="text-xs text-white/60 font-semibold">
                  📚 الصف والفرع: {resumeData.studentInfo.grade} • {resumeData.studentInfo.class}
                </p>
                <p className="text-xs text-white/60 font-semibold">
                  📝 نوع الاختبار: {resumeData.config.mode === 'comprehensive' ? 'الاختبار الشامل' :
                   resumeData.config.mode === 'unit1' ? 'اختبار الوحدة الأولى' : 'اختبار الوحدة الثانية'}
                </p>
                <p className="text-xs text-white/60 font-semibold">
                  📊 الإجابات المسجلة: تم حل {Object.keys(resumeData.selectedAnswers || {}).length} سؤالاً من أصل {resumeData.questions?.length}
                </p>
              </div>
              <p className="text-xs text-white/50 leading-relaxed text-center">
                هل تود متابعة الاختبار من حيث توقفت، أم ترغب في بدء اختبار جديد تماماً؟
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2 relative z-10">
              <button
                onClick={handleResumeQuiz}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-lg active:scale-95 cursor-pointer text-sm"
              >
                متابعة الاختبار الآن
              </button>
              <button
                onClick={handleDiscardSavedQuiz}
                className="flex-1 bg-white/5 hover:bg-white/10 text-white/80 font-bold py-3.5 px-4 rounded-xl transition-all border border-white/10 active:scale-95 cursor-pointer text-sm"
              >
                بدء اختبار جديد
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER METADATA */}
      {appState !== 'teacher' && appState !== 'certificate' && (
        <footer className="py-6 border-t border-white/5 text-center text-xs text-white/30 z-10 bg-[#060814]/40 select-none">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-medium">جميع الحقوق محفوظة © {new Date().getFullYear()} اختبار الرياضيات التفاعلي للأستاذ محمد الديب.</p>
            <p className="font-medium italic text-white/45">Education Powered by Al-Deeb Solutions</p>
          </div>
        </footer>
      )}

    </div>
  );
}
