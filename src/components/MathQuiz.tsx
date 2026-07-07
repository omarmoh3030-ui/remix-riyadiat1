/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StudentInfo, QuizConfig, QuizSession, Question } from '../types';
import { questions as questionsBank } from '../data/questions';
import { MathText } from './MathText';
import { saveSubmission } from '../services/db';
import { ArrowRight, ArrowLeft, Send, CheckCircle, AlertTriangle, X, Volume2, VolumeX, Maximize2, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MathQuizProps {
  studentInfo: StudentInfo;
  config: QuizConfig;
  onFinishQuiz: (session: QuizSession) => void;
  onCancel: () => void;
}

export const MathQuiz: React.FC<MathQuizProps> = ({ studentInfo, config, onFinishQuiz, onCancel }) => {
  // Load initial questions from localStorage if progress matches, otherwise start empty
  const [questions, setQuestions] = useState<Question[]>(() => {
    try {
      const saved = localStorage.getItem('math_quiz_active_progress_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.studentInfo?.name === studentInfo.name && parsed.config?.mode === config.mode) {
          return parsed.questions || [];
        }
      }
    } catch (e) {
      console.error("Error reading saved questions:", e);
    }
    return [];
  });

  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('math_quiz_active_progress_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.studentInfo?.name === studentInfo.name && parsed.config?.mode === config.mode) {
          return typeof parsed.currentIndex === 'number' ? parsed.currentIndex : 0;
        }
      }
    } catch (e) {
      console.error("Error reading saved current index:", e);
    }
    return 0;
  });

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('math_quiz_active_progress_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.studentInfo?.name === studentInfo.name && parsed.config?.mode === config.mode) {
          return parsed.selectedAnswers || {};
        }
      }
    } catch (e) {
      console.error("Error reading saved selected answers:", e);
    }
    return {};
  });
  
  const [showConfirmSubmit, setShowConfirmSubmit] = useState<boolean>(false);
  const [showCancelWarning, setShowCancelWarning] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const containerRef = React.useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        if (containerRef.current.requestFullscreen) {
          await containerRef.current.requestFullscreen();
        } else if ((containerRef.current as any).webkitRequestFullscreen) {
          await (containerRef.current as any).webkitRequestFullscreen();
        } else if ((containerRef.current as any).msRequestFullscreen) {
          await (containerRef.current as any).msRequestFullscreen();
        } else {
          setIsFullscreen(true);
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if ((document as any).webkitExitFullscreen) {
          await (document as any).webkitExitFullscreen();
        } else if ((document as any).msExitFullscreen) {
          await (document as any).msExitFullscreen();
        } else {
          setIsFullscreen(false);
        }
      }
    } catch (err) {
      console.warn("Fullscreen request failed, applying simulated fallback:", err);
      setIsFullscreen(prev => !prev);
    }
  };

  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('math_quiz_muted') === 'true';
    } catch {
      return false;
    }
  });

  const playFeedbackSound = (type: 'correct' | 'incorrect') => {
    if (isMuted) return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      if (type === 'correct') {
        const now = ctx.currentTime;
        // Warm, pleasant chime: E5 (659.25Hz) -> A5 (880Hz)
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(659.25, now);
        gain1.gain.setValueAtTime(0.08, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.25);

        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(880, now + 0.08);
        gain2.gain.setValueAtTime(0.1, now + 0.08);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(now + 0.08);
        osc2.stop(now + 0.35);
      } else {
        const now = ctx.currentTime;
        // Soft, non-jarring incorrect slide: 200Hz down to 150Hz
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.linearRampToValueAtTime(150, now + 0.22);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {
      console.error("Audio feedback error:", e);
    }
  };

  const toggleMute = () => {
    setIsMuted(prev => {
      const next = !prev;
      try {
        localStorage.setItem('math_quiz_muted', String(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  // Load and shuffle questions on component mount if no saved session was restored
  useEffect(() => {
    if (questions.length > 0) return;

    let list = [...questionsBank];
    
    // Filter based on configuration
    if (config.mode === 'unit1') {
      list = list.filter(q => q.unit === 1);
    } else if (config.mode === 'unit2') {
      list = list.filter(q => q.unit === 2);
    }

    // Shuffle and pick the required number of questions
    const shuffled = shuffleArray(list);
    const picked = shuffled.slice(0, config.totalQuestions);
    setQuestions(picked);
  }, [config]);

  // Persist current progress to localStorage as the student answers questions
  useEffect(() => {
    if (questions.length === 0) return;

    try {
      const progress = {
        studentInfo,
        config,
        questions,
        currentIndex,
        selectedAnswers,
        updatedAt: Date.now()
      };
      localStorage.setItem('math_quiz_active_progress_v1', JSON.stringify(progress));
    } catch (e) {
      console.error("Failed to save progress to localStorage:", e);
    }
  }, [questions, currentIndex, selectedAnswers, studentInfo, config]);

  const shuffleArray = (array: Question[]) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (optIdx: number) => {
    if (!currentQuestion) return;

    // Play subtle audio feedback based on correctness
    const isCorrect = optIdx === currentQuestion.correctAnswerIndex;
    playFeedbackSound(isCorrect ? 'correct' : 'incorrect');

    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: optIdx
    });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleFinishAttempt = () => {
    setShowConfirmSubmit(true);
  };

  const handleSubmitQuiz = async () => {
    setIsSubmitting(true);
    try {
      // Calculate results
      let score = 0;
      questions.forEach(q => {
        const userAnsIdx = selectedAnswers[q.id];
        if (userAnsIdx !== undefined && userAnsIdx === q.correctAnswerIndex) {
          score++;
        }
      });

      const totalQs = questions.length;
      const percentage = Math.round((score / totalQs) * 100);

      // Determine performance level
      let performanceLevel: QuizSession['performanceLevel'] = 'NeedsImprovement';
      if (percentage >= 85) {
        performanceLevel = 'Excellent';
      } else if (percentage >= 75) {
        performanceLevel = 'VeryGood';
      } else if (percentage >= 60) {
        performanceLevel = 'Good';
      }

      // Format Date & Time cleanly
      const today = new Date();
      const dateStr = today.toLocaleDateString('ar-EG', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/[\u200E\u200F]/g, '');
      const timeStr = today.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).replace(/[\u200E\u200F]/g, '');

      // Create unique professional certificate code
      const certId = generateCertificateId();

      const session: QuizSession = {
        id: certId,
        studentInfo,
        score,
        totalQuestions: totalQs,
        percentage,
        performanceLevel,
        date: dateStr,
        time: timeStr,
        answers: selectedAnswers
      };

      // Save submission to database (Firestore + LocalStorage cache)
      await saveSubmission(session);

      // Clear current active progress from localStorage since the test is completed
      localStorage.removeItem('math_quiz_active_progress_v1');

      // Complete and callback
      onFinishQuiz(session);
    } catch (error) {
      console.error("Failed to submit quiz results:", error);
      // fallback beautiful HTML notification should be preferred, but we will print to console
    } finally {
      setIsSubmitting(false);
      setShowConfirmSubmit(false);
    }
  };

  function generateCertificateId(): string {
    const chars = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    let result = 'DEEB-';
    for (let i = 0; i < 6; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
  }

  if (questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 min-h-[300px]">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-white/60 mt-4 text-sm font-semibold">جاري تحضير وتوليد أسئلة الاختبار بشكل عشوائي وموثق...</p>
      </div>
    );
  }

  // Calculate overall completion percent
  const completionPercent = Math.round(((currentIndex + 1) / questions.length) * 100);
  const answeredCount = Object.keys(selectedAnswers).length;
  const hasUnanswered = answeredCount < questions.length;

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`w-full transition-all duration-300 ${
        isFullscreen 
          ? 'fixed inset-0 z-[99] overflow-y-auto bg-[#060814] flex flex-col justify-start items-center p-4 sm:p-8 md:p-12' 
          : 'max-w-3xl bg-white/10 backdrop-blur-xl rounded-[40px] p-6 sm:p-8 shadow-2xl border border-white/20 relative'
      }`}
      style={{ direction: 'rtl' }}
    >
      <div className={isFullscreen ? "w-full max-w-3xl bg-white/10 backdrop-blur-xl rounded-[32px] p-6 sm:p-8 border border-white/15 space-y-6 my-auto shadow-2xl" : "space-y-6"}>
        
        {/* HEADER SECTION */}
        <div className="flex justify-between items-center pb-4 border-b border-white/10 gap-4 flex-wrap">
          <div>
            <span className="text-xs bg-blue-500/10 text-blue-300 font-bold px-2.5 py-0.5 rounded-full border border-blue-500/20">
              {config.mode === 'comprehensive' ? 'الاختبار الشامل للرياضيات' :
               config.mode === 'unit1' ? 'اختبار الوحدة الأولى' : 'اختبار الوحدة الثانية'}
            </span>
            <h3 className="text-lg font-black text-white mt-1">
              الطالب(ة): {studentInfo.name}
            </h3>
            <p className="text-xs text-white/50 mt-0.5 font-semibold">
              {studentInfo.grade} • {studentInfo.class}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Fullscreen Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleFullscreen}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 cursor-pointer flex items-center justify-center transition-colors hover:text-blue-300"
              title={isFullscreen ? "إنهاء ملء الشاشة" : "تفعيل وضع ملء الشاشة للتركيز"}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </motion.button>

            {/* Sound Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.08)" }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleMute}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 cursor-pointer flex items-center justify-center transition-colors hover:text-blue-300"
              title={isMuted ? "تفعيل الصوت" : "كتم الصوت"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "rgba(239, 68, 68, 0.15)", borderColor: "rgba(239, 68, 68, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowCancelWarning(true)}
              className="bg-white/5 text-white/70 hover:text-red-400 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all border border-white/10 cursor-pointer"
            >
              انسحاب من الاختبار
            </motion.button>
          </div>
        </div>

      {/* PROGRESS TRACKER */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-white/60 font-bold">
          <span>السؤال الحالي: {currentIndex + 1} من {questions.length}</span>
          <span>معدل الإنجاز: {completionPercent}%</span>
        </div>
        <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden">
          <motion.div 
            className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${completionPercent}%` }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          ></motion.div>
        </div>
      </div>

      {/* QUESTION BOARD CARD */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          whileHover={{ 
            scale: 1.008,
            borderColor: "rgba(255, 255, 255, 0.18)",
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.25)"
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4 cursor-default"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-blue-300 tracking-wide uppercase bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
              السؤال رقم {currentIndex + 1}
            </span>
            
            {currentQuestion.topic && (
              <span className="text-xs text-purple-300 font-bold">
                المبحث: {currentQuestion.topic}
              </span>
            )}
          </div>

          {/* Dynamic visual math rendering */}
          <div className="text-base sm:text-lg font-extrabold text-white leading-relaxed text-right py-2">
            <MathText text={currentQuestion.questionText} />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* MCQS CHOICE CARDS */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.05
              }
            }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
        >
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedAnswers[currentQuestion.id] === idx;
            const letter = idx === 0 ? 'أ' : idx === 1 ? 'ب' : idx === 2 ? 'ج' : 'د';
            
            return (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  visible: { opacity: 1, y: 0 }
                }}
                whileHover={{ 
                  scale: 1.015,
                  y: -2,
                  borderColor: isSelected ? "rgba(59, 130, 246, 0.85)" : "rgba(255, 255, 255, 0.22)",
                  backgroundColor: isSelected ? "rgba(37, 99, 235, 0.38)" : "rgba(255, 255, 255, 0.09)",
                  boxShadow: isSelected ? "0 10px 20px -5px rgba(59, 130, 246, 0.15)" : "0 10px 20px -5px rgba(0, 0, 0, 0.15)"
                }}
                whileTap={{ scale: 0.985 }}
                onClick={() => handleSelectOption(idx)}
                className={`p-4 rounded-2xl border-2 cursor-pointer relative flex items-center justify-between select-none ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-600/30 text-white shadow-lg shadow-blue-500/10' 
                    : 'border-white/10 bg-white/5 text-white/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <motion.span 
                    animate={{ scale: isSelected ? 1.08 : 1 }}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-sm transition-colors ${
                      isSelected ? 'bg-blue-500 text-white' : 'bg-white/10 text-white/50'
                    }`}
                  >
                    {letter}
                  </motion.span>
                  <div className="text-sm font-semibold select-all text-right">
                    <MathText text={option} />
                  </div>
                </div>

                {isSelected && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-blue-500 text-white rounded-full p-0.5"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* ACTION NAVIGATION BAR */}
      <div className="flex justify-between items-center pt-5 border-t border-white/10">
        
        {/* Previous Button */}
        <motion.button
          whileHover={currentIndex > 0 ? { scale: 1.02, x: 2 } : {}}
          whileTap={currentIndex > 0 ? { scale: 0.98 } : {}}
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="bg-white/5 hover:bg-white/10 border border-white/5 text-white disabled:opacity-30 disabled:hover:bg-white/5 py-3 px-5 rounded-xl font-bold text-sm transition-all flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
        >
          <ArrowRight className="w-4 h-4" />
          السؤال السابق
        </motion.button>

        {/* Next / Submit Button */}
        {currentIndex === questions.length - 1 ? (
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleFinishAttempt}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white py-3 px-6 rounded-xl font-bold text-sm transition-all flex items-center gap-1.5 shadow-lg shadow-blue-500/20 cursor-pointer"
          >
            إنهاء الاختبار وتسليم الإجابات
            <Send className="w-4 h-4" />
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02, x: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="bg-white/10 hover:bg-white/15 border border-white/10 text-white py-3 px-6 rounded-xl font-bold text-sm transition-all flex items-center gap-1.5 cursor-pointer"
          >
            السؤال التالي
            <ArrowLeft className="w-4 h-4" />
          </motion.button>
        )}

      </div>
    </div>

      {/* CONFIRMATION SUBMISSION DIALOG */}
      <AnimatePresence>
        {showConfirmSubmit && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#060814]/80 backdrop-blur-md flex items-center justify-center p-4 z-50"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="w-full max-w-md bg-[#0d1026] rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/10 space-y-5 text-center"
            >
              <div className="p-3 bg-blue-500/10 text-blue-400 rounded-full w-14 h-14 mx-auto border border-blue-500/20 mb-2 flex items-center justify-center select-none">
                <CheckCircle className="w-8 h-8" />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-xl font-black text-white">تأكيد تسليم إجاباتك</h4>
                <p className="text-sm text-white/60 leading-relaxed">
                  هل أنت متأكد من مراجعة كافة إجاباتك وتسليم الاختبار؟ سيقوم النظام بتصحيحها فوراً ورصد التقدير النهائي.
                </p>

                {/* Has unanswered alert block instead of window.confirm */}
                {hasUnanswered && (
                  <div className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl text-right space-y-1 mt-3">
                    <p className="text-xs font-bold text-red-400 flex items-center gap-1.5 justify-start">
                      <AlertTriangle className="w-4 h-4" />
                      تنبيه بالأسئلة غير المكتملة:
                    </p>
                    <p className="text-xs text-red-300/80 leading-relaxed">
                      لقد قمت بالإجابة على <strong className="text-red-400 font-bold">{answeredCount}</strong> سؤالاً فقط من أصل <strong className="font-bold">{questions.length}</strong>. يمكنك العودة لتجيب على المتبقي للحصول على درجة أفضل.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  onClick={handleSubmitQuiz}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white py-3.5 px-4 rounded-xl font-bold text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      جاري رصد النتيجة...
                    </>
                  ) : (
                    'نعم، تسليم وتصحيح'
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting}
                  onClick={() => setShowConfirmSubmit(false)}
                  className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-3.5 px-4 rounded-xl font-bold text-sm transition-all cursor-pointer"
                >
                  تراجع للمراجعة
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CANCEL ASSESSMENT WARNING */}
      <AnimatePresence>
        {showCancelWarning && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#060814]/80 backdrop-blur-md flex items-center justify-center p-4 z-50"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="w-full max-w-md bg-[#0d1026] rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/10 space-y-5 text-center"
            >
              <div className="p-3 bg-red-500/10 text-red-400 rounded-full w-14 h-14 mx-auto border border-red-500/20 mb-2 flex items-center justify-center select-none animate-pulse">
                <AlertTriangle className="w-8 h-8" />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-xl font-black text-red-400">هل تود حقاً الانسحاب؟</h4>
                <p className="text-sm text-white/60 leading-relaxed">
                  عند انسحابك الآن، سيتم إلغاء جلستك الحالية ولن يتم حفظ أو تسجيل أي نتائج أو درجات أو إصدار شهادة تفوق لك.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    localStorage.removeItem('math_quiz_active_progress_v1');
                    onCancel();
                  }}
                  className="flex-1 bg-red-600 hover:bg-red-500 text-white py-3.5 px-4 rounded-xl font-bold text-sm transition-all shadow-lg cursor-pointer"
                >
                  نعم، انسحاب وإلغاء
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowCancelWarning(false)}
                  className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-3.5 px-4 rounded-xl font-bold text-sm transition-all cursor-pointer"
                >
                  مواصلة الاختبار
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
};
