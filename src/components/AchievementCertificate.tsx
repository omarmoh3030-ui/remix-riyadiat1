/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { QuizSession } from '../types';
import { Award, Printer, Share2, RefreshCw, Calendar, CheckCircle, Home } from 'lucide-react';

interface AchievementCertificateProps {
  session: QuizSession;
  onRetake: () => void;
  onGoHome: () => void;
}

export const AchievementCertificate: React.FC<AchievementCertificateProps> = ({ session, onRetake, onGoHome }) => {
  const certificateRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'شهادتي في اختبار الرياضيات التفاعلي',
        text: `لقد حصلت على تقدير ${getPerformanceLabelArabic(session.performanceLevel)} بنسبة ${session.percentage}% في اختبار الرياضيات التفاعلي بإشراف أ. محمد الديب!`,
        url: window.location.href,
      }).catch(err => console.log('Error sharing:', err));
    } else {
      // Fallback: Copy Certificate ID
      navigator.clipboard.writeText(session.id);
      alert('تم نسخ رقم الشهادة الفريد بنجاح! يمكنك مشاركته مع معلمك لتأكيد النتيجة.');
    }
  };

  function getPerformanceLabelArabic(level: string): string {
    switch (level) {
      case 'Excellent': return 'امتياز مع مرتبة الشرف 🏆';
      case 'VeryGood': return 'جيد جداً مرتفع 🌟';
      case 'Good': return 'جيد متفوق ✨';
      default: return 'ناجح ومجتهد 👍';
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0C1B] text-white py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center antialiased relative overflow-hidden" style={{ direction: 'rtl' }}>
      
      {/* DECORATIVE BACKGROUND GRADIENTS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Dynamic style tag for landscape print isolation */}
      <style>{`
        @media print {
          /* Hide everything except the certificate print container */
          body * {
            visibility: hidden !important;
            background: none !important;
          }
          #print-area-certificate, #print-area-certificate * {
            visibility: visible !important;
          }
          #print-area-certificate {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
            background-color: white !important;
            transform: scale(1) !important;
            transform-origin: top left !important;
          }
          /* Configure landscape output orientation and margins */
          @page {
            size: landscape;
            margin: 0.5cm;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      <div className="w-full max-w-4xl space-y-8 no-print z-10 relative">
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 mb-2">
            <CheckCircle className="w-10 h-10 animate-bounce" />
          </div>
          <h1 className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-l from-white to-blue-200">مبارك النجاح والتفوق!</h1>
          <p className="text-white/60 text-sm max-w-md mx-auto leading-relaxed">
            لقد أنهيت الاختبار بنجاح، وتم تسجيل درجاتك في النظام السحابي للمعلم وتوليد شهادة تفوق رسمية وموثقة باسمك.
          </p>
        </div>
      </div>

      {/* THE CERTIFICATE CONTAINER - Scaled beautiful design */}
      <div 
        id="print-area-certificate"
        ref={certificateRef}
        className="w-full max-w-4xl bg-orange-50/15 border-8 border-amber-600/60 p-6 sm:p-10 my-8 rounded-2xl shadow-2xl relative overflow-hidden bg-[radial-gradient(#fdfbf7_1px,transparent_1px)] [background-size:16px_16px] bg-stone-50 text-stone-900 border-double select-none aspect-[1.414/1] flex flex-col justify-between z-10"
      >
        
        {/* Certificate Decorative Corners */}
        <div className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-amber-600 m-2 pointer-events-none rounded-tr-lg"></div>
        <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-amber-600 m-2 pointer-events-none rounded-tl-lg"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-amber-600 m-2 pointer-events-none rounded-br-lg"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 border-b-4 border-l-4 border-amber-600 m-2 pointer-events-none rounded-bl-lg"></div>
        
        {/* Certificate Islamic Geometrical Background Seal */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none w-[450px] h-[450px]">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
            <polygon points="50,0 65,35 100,35 70,55 80,100 50,75 20,100 30,55 0,35 35,35" />
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="15" />
          </svg>
        </div>

        {/* Certificate Header */}
        <div className="flex justify-between items-center border-b border-amber-600/20 pb-4">
          <div className="text-right">
            <span className="text-xs font-bold text-amber-850 tracking-widest uppercase">الجمهورية العربية المصرية</span>
            <h4 className="text-sm font-extrabold text-stone-700 mt-1">منصة الرياضيات المتميزة</h4>
          </div>
          
          <div className="text-center">
            <Award className="w-14 h-14 text-amber-600 mx-auto" />
            <h2 className="text-2xl font-extrabold text-amber-800 tracking-tight mt-1 font-sans">شهادة تفوق وتقدير</h2>
          </div>

          <div className="text-left">
            <span className="text-xs text-stone-500 font-semibold block">كود الموثوقية ID:</span>
            <span className="text-xs font-mono font-bold text-amber-700 bg-amber-600/10 px-2 py-0.5 rounded border border-amber-600/20 mt-1 inline-block select-all">{session.id}</span>
          </div>
        </div>

        {/* Certificate Body Content */}
        <div className="text-center space-y-6 my-4">
          <p className="text-sm sm:text-base font-semibold text-stone-600 leading-relaxed tracking-wide">
            تشهد إدارة مادة الرياضيات التعليمية بالمنصة بأن الطالب(ة) المتفوق(ة):
          </p>

          <div className="my-3">
            <h3 className="text-3xl font-black text-amber-900 border-b-2 border-dashed border-amber-600/40 pb-2 px-10 inline-block min-w-[280px]">
              {session.studentInfo.name}
            </h3>
          </div>

          <p className="text-sm sm:text-base text-stone-700 max-w-2xl mx-auto leading-loose font-medium">
            قد اجتاز بنجاح وتفوق باهر <span className="font-extrabold text-amber-800">اختبار الرياضيات التفاعلي الموثق</span> المقرّر في الفترات الحقيقية والجذور والأسس وقوانين التحليل الجبري للعام الدراسي الحالي،
          </p>

          {/* Performance summary details inside certificate */}
          <div className="grid grid-cols-3 gap-2 bg-amber-600/5 rounded-xl py-3 px-6 border border-amber-600/10 max-w-lg mx-auto text-xs sm:text-sm">
            <div className="text-center">
              <span className="text-stone-500 block">الصف الدراسي</span>
              <strong className="text-stone-850 font-bold block mt-1">{session.studentInfo.grade}</strong>
            </div>
            <div className="text-center border-x border-amber-600/20">
              <span className="text-stone-500 block">الفصل</span>
              <strong className="text-stone-850 font-bold block mt-1">{session.studentInfo.class}</strong>
            </div>
            <div className="text-center">
              <span className="text-stone-500 block">الدرجة والتقدير</span>
              <strong className="text-emerald-700 font-bold block mt-1">
                {session.score} من {session.totalQuestions} ({session.percentage}%) - {session.performanceLevel === 'Excellent' ? 'ممتاز' : 'جيد جداً'}
              </strong>
            </div>
          </div>
        </div>

        {/* Certificate Footer / Signatures */}
        <div className="flex justify-between items-end border-t border-amber-600/20 pt-4 text-xs sm:text-sm">
          <div className="text-right">
            <span className="text-stone-500 block">تاريخ إصدار الشهادة:</span>
            <div className="flex items-center gap-1.5 mt-1 font-semibold text-stone-850">
              <Calendar className="w-4 h-4 text-amber-700" />
              <span>{session.date}</span>
              <span className="text-[10px] opacity-60 font-mono">({session.time})</span>
            </div>
          </div>

          {/* Golden Seal of Academic Distinction */}
          <div className="hidden sm:block relative">
            <div className="w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center border-4 border-white shadow-lg relative z-10">
              <div className="text-center">
                <span className="text-[9px] text-white block leading-none font-bold">منصة</span>
                <span className="text-xs text-white block leading-none font-black mt-1">التميز</span>
                <span className="text-[8px] text-amber-200 block leading-none font-semibold mt-0.5">MATH 2026</span>
              </div>
            </div>
            {/* Ribbon accents behind badge */}
            <div className="absolute top-10 left-3 w-4 h-14 bg-amber-700 transform rotate-12 origin-top rounded-b"></div>
            <div className="absolute top-10 right-3 w-4 h-14 bg-amber-750 transform -rotate-12 origin-top rounded-b"></div>
          </div>

          <div className="text-center flex flex-col items-center">
            <span className="text-stone-500 block mb-1">معلم المادة العام:</span>
            <strong className="text-amber-900 text-lg font-black tracking-tight block">أ. محمد الديب</strong>
            <span className="text-[9px] text-emerald-700 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full mt-1 font-bold select-none">توقيع رقمي معتمد</span>
          </div>
        </div>

      </div>

      {/* CONTROLS (Hides during native browser print) */}
      <div className="w-full max-w-4xl no-print flex flex-col sm:flex-row gap-4 mt-4 justify-center z-10">
        <button
          onClick={handlePrint}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg shadow-blue-500/20"
        >
          <Printer className="w-5 h-5" />
          طباعة الشهادة وحفظها PDF
        </button>

        <button
          onClick={handleShare}
          className="bg-white/5 hover:bg-white/10 text-white font-semibold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer border border-white/10"
        >
          <Share2 className="w-5 h-5" />
          مشاركة أو نسخ كود الشهادة
        </button>

        <button
          onClick={onRetake}
          className="bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-600/40 font-semibold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          <RefreshCw className="w-5 h-5" />
          إعادة المحاولة وتحسين الدرجة
        </button>

        <button
          onClick={onGoHome}
          className="bg-white/10 hover:bg-white/15 text-white font-semibold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer border border-white/10"
        >
          <Home className="w-5 h-5" />
          العودة للرئيسية
        </button>
      </div>

    </div>
  );
};
