/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { StudentInfo, QuizConfig } from '../types';
import { User, ClipboardList, BookOpen, GraduationCap, Award, HelpCircle, Check } from 'lucide-react';

interface StudentFormProps {
  onStartQuiz: (info: StudentInfo, config: QuizConfig) => void;
  onOpenTeacherDashboard: () => void;
}

export const StudentForm: React.FC<StudentFormProps> = ({ onStartQuiz, onOpenTeacherDashboard }) => {
  const [name, setName] = useState<string>('');
  const [grade, setGrade] = useState<string>('الصف الثاني الإعدادي - عام');
  const [classSection, setClassSection] = useState<string>('فصل 1');
  const [customClass, setCustomClass] = useState<string>('');
  const [seatNumber, setSeatNumber] = useState<string>('');
  const [quizMode, setQuizMode] = useState<'comprehensive' | 'unit1' | 'unit2'>('comprehensive');

  const [errors, setErrors] = useState<{ name?: string; customClass?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; customClass?: string } = {};

    // Arabic Name Validation (Min 3 words to prevent nicknames/fake entries)
    const trimmedName = name.trim();
    if (!trimmedName) {
      newErrors.name = 'الاسم بالكامل مطلوب لبدء الاختبار!';
    } else {
      const words = trimmedName.split(/\s+/);
      if (words.length < 3) {
        newErrors.name = 'يرجى كتابة الاسم ثلاثياً على الأقل لتوثيقه بالشهادة!';
      }
    }

    if (classSection === 'custom' && !customClass.trim()) {
      newErrors.customClass = 'يرجى كتابة اسم/رقم الفصل الخاص بك!';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    
    const finalClass = classSection === 'custom' ? customClass.trim() : classSection;

    const studentInfo: StudentInfo = {
      name: trimmedName,
      grade,
      class: finalClass,
      seatNumber: seatNumber.trim() || undefined
    };

    const quizConfig: QuizConfig = {
      mode: quizMode,
      totalQuestions: quizMode === 'comprehensive' ? 15 : 10
    };

    onStartQuiz(studentInfo, quizConfig);
  };

  return (
    <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl rounded-[40px] p-6 sm:p-10 shadow-2xl border border-white/20 space-y-8 relative overflow-hidden" style={{ direction: 'rtl' }}>
      
      {/* Visual Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex p-3 bg-blue-500/10 text-blue-400 rounded-2xl border border-blue-500/20 mb-1 select-none">
          <ClipboardList className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-white tracking-tight">التسجيل وتهيئة الاختبار</h2>
        <p className="text-sm text-white/60 max-w-md mx-auto leading-relaxed">
          يرجى ملء بياناتك الشخصية بدقة. سيتم استخدام هذه البيانات لإرسال نتيجتك وحفر اسمك على شهادة التفوق التفاعلية.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Form Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Full Name */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold text-blue-100/90 flex items-center gap-1.5">
              <User className="w-4 h-4 text-blue-400" />
              اسم الطالب بالكامل (ثلاثي على الأقل) *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              placeholder="مثال: أحمد محمد عبد الرحمن"
              className={`w-full bg-[#131735]/40 border ${errors.name ? 'border-red-400 focus:ring-red-400/50' : 'border-white/10 focus:ring-blue-500/50'} rounded-2xl py-3.5 px-4 text-right focus:outline-none focus:ring-2 focus:border-transparent transition-all placeholder-white/30 font-semibold text-white`}
            />
            {errors.name ? (
              <p className="text-xs text-red-400 font-medium">{errors.name}</p>
            ) : (
              <p className="text-[11px] text-white/40 leading-none">سيتم حفر هذا الاسم تلقائياً على شهادتك الرسمية في حال تفوقك.</p>
            )}
          </div>

          {/* Grade / Branch Selection */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-blue-100/90 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-blue-400" />
              الصف والفرع الدراسي *
            </label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full bg-[#131735]/95 border border-white/15 rounded-2xl py-3.5 px-4 text-right focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all font-semibold text-white cursor-pointer"
            >
              <option value="الصف الثاني الإعدادي - عام">الصف الثاني الإعدادي - عام</option>
              <option value="الصف الثاني الإعدادي - لغات">الصف الثاني الإعدادي - لغات</option>
              <option value="الصف الثاني الإعدادي - أزهر">الصف الثاني الإعدادي - أزهر</option>
            </select>
          </div>

          {/* Class / Section */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-blue-100/90 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-blue-400" />
              الفصل الدراسي *
            </label>
            <select
              value={classSection}
              onChange={(e) => {
                setClassSection(e.target.value);
                if (errors.customClass) setErrors({ ...errors, customClass: undefined });
              }}
              className="w-full bg-[#131735]/95 border border-white/15 rounded-2xl py-3.5 px-4 text-right focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all font-semibold text-white cursor-pointer"
            >
              <option value="فصل 1">مجموعة فصل 1</option>
              <option value="فصل 2">مجموعة فصل 2</option>
              <option value="فصل 3">مجموعة فصل 3</option>
              <option value="فصل 4">مجموعة فصل 4</option>
              <option value="فصل 5">مجموعة فصل 5</option>
              <option value="custom">أخرى (كتابة اسم الفصل)</option>
            </select>
          </div>

          {/* Custom Class manual entry */}
          {classSection === 'custom' && (
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-bold text-white/90">اكتب اسم أو رقم الفصل الخاص بك *</label>
              <input
                type="text"
                required
                value={customClass}
                onChange={(e) => {
                  setCustomClass(e.target.value);
                  if (errors.customClass) setErrors({ ...errors, customClass: undefined });
                }}
                placeholder="مثال: فصل 2/3 أو مجموعة التميز"
                className={`w-full bg-[#131735]/40 border ${errors.customClass ? 'border-red-400 focus:ring-red-400/50' : 'border-white/10 focus:ring-blue-500/50'} rounded-2xl py-3.5 px-4 text-right focus:outline-none focus:ring-2 focus:border-transparent transition-all placeholder-white/30 font-semibold text-white`}
              />
              {errors.customClass && (
                <p className="text-xs text-red-400 font-medium">{errors.customClass}</p>
              )}
            </div>
          )}

          {/* Seat Number (Optional) */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold text-blue-100/90 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-blue-400" />
              رقم الجلوس العام (اختياري)
            </label>
            <input
              type="text"
              value={seatNumber}
              onChange={(e) => setSeatNumber(e.target.value.replace(/[^0-9]/g, ''))} // numbers only
              placeholder="مثال: 45091 (أرقام فقط)"
              className="w-full bg-[#131735]/40 border border-white/10 rounded-2xl py-3.5 px-4 text-right focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all placeholder-white/30 font-semibold text-white text-center font-mono"
            />
          </div>

        </div>

        {/* QUIZ SCOPE / SCOPE SELECTOR (Bento Grid Style) */}
        <div className="space-y-3 pt-2">
          <label className="text-sm font-bold text-blue-100/90 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-blue-400" />
            اختر نطاق الاختبار والأسئلة *
          </label>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            
            {/* Comprehensive mode */}
            <div 
              onClick={() => setQuizMode('comprehensive')}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative select-none flex flex-col justify-between ${
                quizMode === 'comprehensive' 
                  ? 'border-blue-500 bg-blue-600/30 text-white shadow-lg shadow-blue-500/10 scale-[1.01]' 
                  : 'border-white/10 bg-white/5 hover:bg-white/10 text-white/80'
              }`}
            >
              {quizMode === 'comprehensive' && (
                <div className="absolute top-3 left-3 bg-blue-500 text-white rounded-full p-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}
              <div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border inline-block mb-2 ${
                  quizMode === 'comprehensive' ? 'bg-blue-500/20 text-blue-200 border-blue-500/30' : 'bg-white/10 text-white/70 border-white/15'
                }`}>موصى به</span>
                <h4 className="font-extrabold text-sm sm:text-base">الاختبار الشامل</h4>
                <p className={`text-[11px] mt-1 leading-relaxed ${quizMode === 'comprehensive' ? 'text-blue-100/75' : 'text-white/50'}`}>
                  15 سؤالاً تغطي كافة مواضيع المنهج من الجبر والفترات والأسس.
                </p>
              </div>
              <span className={`text-xs font-bold mt-3 block ${quizMode === 'comprehensive' ? 'text-blue-300' : 'text-blue-400'}`}>المدة: غير محددة</span>
            </div>

            {/* Unit 1 Focus */}
            <div 
              onClick={() => setQuizMode('unit1')}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative select-none flex flex-col justify-between ${
                quizMode === 'unit1' 
                  ? 'border-blue-500 bg-blue-600/30 text-white shadow-lg shadow-blue-500/10 scale-[1.01]' 
                  : 'border-white/10 bg-white/5 hover:bg-white/10 text-white/80'
              }`}
            >
              {quizMode === 'unit1' && (
                <div className="absolute top-3 left-3 bg-blue-500 text-white rounded-full p-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}
              <div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border inline-block mb-2 ${
                  quizMode === 'unit1' ? 'bg-blue-500/20 text-blue-200 border-blue-500/30' : 'bg-white/10 text-white/70 border-white/15'
                }`}>الوحدة 1</span>
                <h4 className="font-extrabold text-sm sm:text-base">الأعداد الحقيقية</h4>
                <p className={`text-[11px] mt-1 leading-relaxed ${quizMode === 'unit1' ? 'text-blue-100/75' : 'text-white/50'}`}>
                  10 أسئلة مخصصة للفترات، العمليات على الحقيقية، والجذور التكعيبية والتربيعية.
                </p>
              </div>
              <span className={`text-xs font-bold mt-3 block ${quizMode === 'unit1' ? 'text-blue-300' : 'text-blue-400'}`}>المدة: غير محددة</span>
            </div>

            {/* Unit 2 Focus */}
            <div 
              onClick={() => setQuizMode('unit2')}
              className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative select-none flex flex-col justify-between ${
                quizMode === 'unit2' 
                  ? 'border-blue-500 bg-blue-600/30 text-white shadow-lg shadow-blue-500/10 scale-[1.01]' 
                  : 'border-white/10 bg-white/5 hover:bg-white/10 text-white/80'
              }`}
            >
              {quizMode === 'unit2' && (
                <div className="absolute top-3 left-3 bg-blue-500 text-white rounded-full p-0.5">
                  <Check className="w-3.5 h-3.5" />
                </div>
              )}
              <div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border inline-block mb-2 ${
                  quizMode === 'unit2' ? 'bg-blue-500/20 text-blue-200 border-blue-500/30' : 'bg-white/10 text-white/70 border-white/15'
                }`}>الوحدة 2</span>
                <h4 className="font-extrabold text-sm sm:text-base">الجبر والتحليل</h4>
                <p className={`text-[11px] mt-1 leading-relaxed ${quizMode === 'unit2' ? 'text-blue-100/75' : 'text-white/50'}`}>
                  10 أسئلة تركز على العلاقات، تحليل المقادير الجبرية، والأسس وقوانين الاختصار.
                </p>
              </div>
              <span className={`text-xs font-bold mt-3 block ${quizMode === 'unit2' ? 'text-blue-300' : 'text-blue-400'}`}>المدة: غير محددة</span>
            </div>

          </div>
        </div>

        {/* Buttons Action */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white py-4 px-6 rounded-2xl font-bold text-base transition-transform hover:scale-[1.01] active:scale-95 text-center cursor-pointer shadow-xl shadow-blue-600/20"
          >
            بدء اختبار التحدي الآن
          </button>
          
          <button
            type="button"
            onClick={onOpenTeacherDashboard}
            className="bg-white/5 hover:bg-white/10 text-white py-4 px-6 rounded-2xl font-bold text-sm transition-all active:scale-95 cursor-pointer border border-white/10"
          >
            تسجيل دخول المعلم
          </button>
        </div>

      </form>
    </div>
  );
};
