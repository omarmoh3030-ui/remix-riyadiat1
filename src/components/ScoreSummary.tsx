/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { QuizSession } from '../types';
import { Award, AlertCircle, RefreshCw, Home, XCircle } from 'lucide-react';

interface ScoreSummaryProps {
  session: QuizSession;
  onRetake: () => void;
  onGoHome: () => void;
}

export const ScoreSummary: React.FC<ScoreSummaryProps> = ({ session, onRetake, onGoHome }) => {
  return (
    <div className="w-full max-w-xl bg-white/10 backdrop-blur-xl rounded-[40px] p-6 sm:p-10 shadow-2xl border border-white/20 text-center space-y-6 relative overflow-hidden" style={{ direction: 'rtl' }}>
      
      {/* Visual Header Icon */}
      <div className="inline-flex p-4 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20 mb-2 select-none">
        <AlertCircle className="w-12 h-12 animate-pulse" />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-black text-white">لقد أنهيت الاختبار، يا بطل!</h2>
        <p className="text-sm text-white/60 font-semibold leading-relaxed max-w-md mx-auto">
          الاسم: {session.studentInfo.name} • {session.studentInfo.grade}
        </p>
      </div>

      {/* Score gauge container */}
      <div className="p-6 bg-amber-500/5 rounded-2xl border border-amber-500/20 max-w-sm mx-auto space-y-3">
        <span className="text-xs text-white/40 block font-bold">الدرجة الحاصل عليها:</span>
        <div className="flex items-baseline justify-center gap-1 font-mono">
          <span className="text-4xl font-extrabold text-amber-400">{session.score}</span>
          <span className="text-white/30">/</span>
          <span className="text-2xl font-bold text-white/50">{session.totalQuestions}</span>
        </div>
        
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-white/60 font-bold">
            <span>النسبة المئوية: {session.percentage}%</span>
            <span>التقدير: يحتاج تحسين</span>
          </div>
          <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-amber-500 h-full rounded-full"
              style={{ width: `${session.percentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Encouragement Card */}
      <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-right leading-relaxed space-y-2">
        <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
          💡 همسة رياضية من أ. محمد الديب:
        </h4>
        <p className="text-xs text-white/60 leading-loose">
          لا تقلق يا بطل! ارتكاب الأخطاء هو الخطوة الأولى والأساسية نحو بناء العقلية والذكاء الرياضي السليم. راجع دروس الفترات والعمليات على الجذور والأسس وقوانين التحليل مجدداً، ثم اضغط على زر "إعادة المحاولة" لتحسين درجتك وحصد شهادة التفوق الذهبية!
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
        <button
          onClick={onRetake}
          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white py-3.5 px-6 rounded-2xl font-bold text-sm transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          إعادة محاولة الاختبار الآن
        </button>

        <button
          onClick={onGoHome}
          className="bg-white/5 hover:bg-white/10 text-white py-3.5 px-6 rounded-2xl font-bold text-sm transition-all active:scale-95 cursor-pointer border border-white/10"
        >
          <Home className="w-4 h-4" />
          العودة للقائمة الرئيسية
        </button>
      </div>

    </div>
  );
};
