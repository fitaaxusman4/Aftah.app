import React, { useState } from 'react';
import { Award, Shield, ArrowRight, CheckCircle2, AlertCircle, Bookmark, Star, GraduationCap, Clock } from 'lucide-react';
import { LEVEL_EXAMS } from '../data';
import { QuizQuestion, UserProfile } from '../types';

interface ExamViewProps {
  userLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  onExamComplete: (score: number, total: number, earnedXp: number) => void;
  onCancel: () => void;
}

export default function ExamView({ userLevel, onExamComplete, onCancel }: ExamViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showFinishedScreen, setShowFinishedScreen] = useState(false);

  const examQuestions = LEVEL_EXAMS[userLevel] || LEVEL_EXAMS['Beginner'];
  const currentQuestion: QuizQuestion = examQuestions[currentIdx];

  const handleOptionSelect = (optionId: string) => {
    if (hasSubmitted) return;
    setSelectedOptId(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOptId || hasSubmitted) return;
    
    setHasSubmitted(true);
    if (selectedOptId === currentQuestion.correctOptionId) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOptId(null);
    setHasSubmitted(false);

    if (currentIdx < examQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setShowFinishedScreen(true);
    }
  };

  const handleFinish = () => {
    const total = examQuestions.length;
    const finalEarnedXp = score === total ? 100 : score * 40; // 100 XP flat if fully passed
    onExamComplete(score, total, finalEarnedXp);
  };

  if (showFinishedScreen) {
    const finalScorePct = Math.round((score / examQuestions.length) * 100);
    const totalXp = score === examQuestions.length ? 100 : score * 40;
    const passed = finalScorePct >= 60;

    return (
      <div className="max-w-md mx-auto w-full py-8 px-4 text-center space-y-6 animate-[fadeIn_0.5s_ease-out]">
        
        {/* Exam Success Badge */}
        <div className="relative inline-block">
          <div className="w-24 h-24 bg-amber-50 border-2 border-amber-300 rounded-full flex items-center justify-center mx-auto shadow-md animate-[float_4s_ease-in-out_infinite] text-amber-600">
            <GraduationCap className="w-12 h-12" />
          </div>
          <span className="absolute -top-1 -right-1 bg-amber-500 text-white rounded-full p-1.5 shadow-sm text-xs">
            🎓
          </span>
        </div>

        <div className="space-y-2">
          <h2 className="font-sans text-2xl font-black text-on-surface tracking-tight">
            {passed ? 'Exam Passed! Maashallah!' : 'Exam Completed'}
          </h2>
          <p className="font-sans text-sm font-bold text-amber-600">
            {userLevel} Official Level Certification
          </p>
          <p className="text-xs text-on-surface-variant font-medium leading-relaxed max-w-sm mx-auto">
            {passed 
              ? `Congratulations! You have demonstrated key English competency in the Aftah ${userLevel} curriculum.`
              : `Nice attempt. Review the ${userLevel} daily lessons and challenge this exam again to achieve certification!`}
          </p>
        </div>

        {/* Exam stats */}
        <div className="bg-gradient-to-br from-amber-50/40 to-amber-100/10 border border-amber-200 rounded-2xl p-5 shadow-sm divide-y divide-amber-200/55 text-sm font-bold">
          
          <div className="py-2.5 flex justify-between items-center">
            <span className="text-on-surface-variant">Exam Type:</span>
            <span className="text-amber-800">{userLevel} Assessment</span>
          </div>

          <div className="py-2.5 flex justify-between items-center">
            <span className="text-on-surface-variant">Official Score:</span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${
              passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
            }`}>
              {score} / {examQuestions.length} ({finalScorePct}%)
            </span>
          </div>

          <div className="py-2.5 flex justify-between items-center">
            <span className="text-on-surface-variant">Status:</span>
            <span className={passed ? 'text-emerald-600' : 'text-amber-600'}>
              {passed ? 'CERTIFIED ✓' : 'COMPLETED'}
            </span>
          </div>

          <div className="py-2.5 flex justify-between items-center">
            <span className="text-on-surface-variant">XP points earned:</span>
            <span className="text-primary font-black">+{totalXp} XP</span>
          </div>

        </div>

        <button
          onClick={handleFinish}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Claim Certification &amp; Exit</span>
          <ArrowRight className="w-5 h-5" />
        </button>

      </div>
    );
  }

  const isSelectedCorrect = selectedOptId === currentQuestion.correctOptionId;

  return (
    <div className="max-w-xl mx-auto w-full py-4 px-4 space-y-6 pb-36 animate-[fadeIn_0.5s_ease-out]">
      
      {/* Royal Exam header */}
      <div className="flex justify-between items-center">
        <button
          onClick={onCancel}
          className="text-xs font-bold text-on-surface-variant hover:text-amber-600 flex items-center gap-1 cursor-pointer"
        >
          ✕ Quit Exam
        </button>
        <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full text-[10px] font-black text-amber-800 uppercase tracking-wider">
          <Clock className="w-3 h-3 text-amber-600 animate-pulse" />
          <span>OFFICIAL EXAM</span>
        </div>
      </div>

      {/* Progress header bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-bold text-on-surface-variant">
          <span>{userLevel} Syllabus Certification</span>
          <span>Question {currentIdx + 1} of {examQuestions.length}</span>
        </div>
        <div className="w-full bg-amber-100 rounded-full h-2 overflow-hidden shadow-inner">
          <div
            className="bg-amber-500 h-full rounded-full transition-all duration-300"
            style={{ width: `${((currentIdx) / examQuestions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question Details */}
      <section className="bg-gradient-to-r from-amber-50/10 to-amber-100/5 border border-amber-200/70 p-6 rounded-2xl shadow-sm space-y-3">
        <div className="text-[10px] font-black uppercase tracking-widest text-amber-700 flex items-center gap-1">
          <Shield className="w-3.5 h-3.5 text-amber-500" />
          <span>Core Level Verification</span>
        </div>
        <h3 className="font-sans text-lg font-bold text-on-surface leading-snug">
          {currentQuestion.questionStr}
        </h3>
        <p className="font-sans text-xs text-on-surface-variant font-semibold italic">
          {currentQuestion.translationStr}
        </p>
      </section>

      {/* Options */}
      <div className="space-y-3">
        {currentQuestion.options.map((option) => {
          const isSelected = selectedOptId === option.id;
          const isCorrect = option.id === currentQuestion.correctOptionId;
          
          let optionBorderColor = 'border-amber-200/40';
          let optionBgColor = 'bg-white';

          if (hasSubmitted) {
            if (isCorrect) {
              optionBorderColor = 'border-transparent ring-2 ring-emerald-500 bg-emerald-50/60';
            } else if (isSelected) {
              optionBorderColor = 'border-transparent ring-2 ring-error bg-red-50/60';
            } else {
              optionBorderColor = 'border-amber-100/20 opacity-50';
            }
          } else if (isSelected) {
            optionBorderColor = 'border-amber-500 border-2 shadow-sm';
            optionBgColor = 'bg-amber-50/10';
          }

          return (
            <div
              key={option.id}
              onClick={() => handleOptionSelect(option.id)}
              className={`border p-4.5 rounded-2xl flex items-center gap-3.5 cursor-pointer transition-all duration-150 active:scale-[0.99] select-none ${optionBorderColor} ${optionBgColor}`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-sm border shrink-0 transition-colors ${
                isSelected
                  ? 'bg-amber-500 border-amber-500 text-white'
                  : 'bg-amber-50/30 text-amber-800 border-amber-200/50'
              }`}>
                {option.id}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-on-surface truncate">{option.text}</p>
                <p className="text-xs text-on-surface-variant truncate font-medium mt-0.5">{option.translation}</p>
              </div>

              {hasSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
              {hasSubmitted && isSelected && !isCorrect && <AlertCircle className="w-5 h-5 text-error shrink-0" />}
            </div>
          );
        })}
      </div>

      {/* Examination Submit panel */}
      <div className="fixed bottom-16 md:bottom-3 left-0 right-0 p-4 bg-white border-t border-amber-200/60 z-40 w-full max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto rounded-none md:rounded-2xl shadow-lg">
        {!hasSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedOptId}
            className={`w-full font-bold py-3.5 rounded-xl shadow-sm transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer ${
              selectedOptId
                ? 'bg-amber-600 text-white hover:bg-amber-700 active:scale-98'
                : 'bg-surface-container-low text-outline cursor-not-allowed'
            }`}
          >
            Submit Exam Answer
          </button>
        ) : (
          <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
            <div className="flex items-start gap-3">
              <div className={`p-1.5 rounded-full shrink-0 ${isSelectedCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                {isSelectedCorrect ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className={`text-base font-extrabold ${isSelectedCorrect ? 'text-emerald-800' : 'text-red-800'}`}>
                  {isSelectedCorrect ? 'Correct! MashaAllah!' : 'Incorrect Choice'}
                </p>
                <p className="text-xs text-on-surface-variant font-medium mt-1 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 rounded-xl shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{currentIdx === examQuestions.length - 1 ? 'Calculate Exam Results' : 'Next Question'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
