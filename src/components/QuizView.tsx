import React, { useState } from 'react';
import { Award, Flame, Star, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { SAMPLE_QUIZ_QUESTIONS } from '../data';
import { QuizQuestion } from '../types';

interface QuizViewProps {
  onQuizComplete: (score: number, total: number, earnedXp: number, earnedStars: number) => void;
  onCancel: () => void;
}

export default function QuizView({ onQuizComplete, onCancel }: QuizViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showFinishedScreen, setShowFinishedScreen] = useState(false);

  const currentQuestion: QuizQuestion = SAMPLE_QUIZ_QUESTIONS[currentIdx];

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

    if (currentIdx < SAMPLE_QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setShowFinishedScreen(true);
    }
  };

  const handleFinish = () => {
    const total = SAMPLE_QUIZ_QUESTIONS.length;
    const finalEarnedXp = score * 20;
    const finalEarnedStars = score * 5;
    onQuizComplete(score, total, finalEarnedXp, finalEarnedStars);
  };

  if (showFinishedScreen) {
    const finalScorePct = Math.round((score / SAMPLE_QUIZ_QUESTIONS.length) * 100);
    const totalXp = score * 20;
    const totalStars = score * 5;

    return (
      <div className="max-w-md mx-auto w-full py-8 px-4 text-center space-y-6 animate-[fadeIn_0.5s_ease-out]">
        
        {/* Victory illustration and crown */}
        <div className="relative inline-block">
          <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto shadow-md animate-[float_4s_ease-in-out_infinite]">
            <Award className="w-14 h-14" />
          </div>
          <span className="absolute top-1 right-2 bg-amber-400 text-white rounded-full p-1 shadow-sm">
            👑
          </span>
        </div>

        <div className="space-y-2">
          <h2 className="font-sans text-3xl font-extrabold text-on-surface tracking-tight">Lesson Complete!</h2>
          <p className="font-sans text-lg font-extrabold text-primary">Waxaad dhamaysay casharka</p>
          <p className="text-sm text-on-surface-variant font-semibold">
            Great efforts on mastering greetings and basic English parameters!
          </p>
        </div>

        {/* Aggregate statistics score card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm divide-y divide-outline-variant/50">
          
          <div className="py-3 flex justify-between items-center text-sm font-bold">
            <span className="text-on-surface-variant">Answers Score (Natiijada):</span>
            <span className={`px-3 py-1 rounded-full text-xs font-black ${
              finalScorePct >= 70 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
            }`}>
              {score} / {SAMPLE_QUIZ_QUESTIONS.length} ({finalScorePct}%)
            </span>
          </div>

          <div className="py-3 flex justify-between items-center text-sm font-bold">
            <span className="text-on-surface-variant flex items-center gap-1.5"><Star className="w-4 h-4 text-amber-500 fill-amber-500" /> Star Points:</span>
            <span className="text-amber-600 font-extrabold">+{totalStars} Stars</span>
          </div>

          <div className="py-3 flex justify-between items-center text-sm font-bold">
            <span className="text-on-surface-variant flex items-center gap-1.5"><Flame className="w-4 h-4 text-orange-500 fill-orange-500" /> Daily Streak:</span>
            <span className="text-orange-600 font-extrabold">+1 Day Active!</span>
          </div>

          <div className="py-3 flex justify-between items-center text-sm font-bold">
            <span className="text-on-surface-variant">Experience gained:</span>
            <span className="text-primary font-black">+{totalXp} XP</span>
          </div>

        </div>

        <button
          onClick={handleFinish}
          className="w-full bg-primary hover:bg-opacity-95 text-white font-bold py-3.5 rounded-xl shadow-sm active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Claim Rewards &amp; Return</span>
          <ArrowRight className="w-5 h-5" />
        </button>

      </div>
    );
  }

  const isSelectedCorrect = selectedOptId === currentQuestion.correctOptionId;

  return (
    <div className="max-w-xl mx-auto w-full py-4 px-4 space-y-6 pb-36 animate-[fadeIn_0.5s_with_relative]">
      
      {/* Top quiz bar */}
      <div className="flex justify-between items-center">
        <button
          onClick={onCancel}
          className="text-sm font-bold text-on-surface-variant hover:text-primary cursor-pointer"
        >
          ✕ Cancel Lesson
        </button>
        <span className="text-xs font-black bg-surface-container-low px-3 py-1 rounded-full text-on-surface-variant">
          QUESTION {currentIdx + 1} OF {SAMPLE_QUIZ_QUESTIONS.length}
        </span>
      </div>

      {/* Progress header bar */}
      <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden">
        <div
          className="bg-primary h-full rounded-full transition-all duration-300"
          style={{ width: `${((currentIdx) / SAMPLE_QUIZ_QUESTIONS.length) * 100}%` }}
        ></div>
      </div>

      {/* Question Text details */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 shadow-sm space-y-2.5">
        <div className="text-xs font-extrabold uppercase tracking-widest text-primary-container">Identify Correct English</div>
        <h3 className="font-sans text-xl font-bold text-on-surface leading-tight">
          {currentQuestion.questionStr}
        </h3>
        <p className="font-sans text-sm text-on-surface-variant font-semibold italic">
          {currentQuestion.translationStr}
        </p>
      </section>

      {/* Interactive Options list */}
      <div className="space-y-3">
        {currentQuestion.options.map((option) => {
          const isSelected = selectedOptId === option.id;
          const isCorrect = option.id === currentQuestion.correctOptionId;
          
          let optionBorderColor = 'border-outline-variant';
          let optionBgColor = 'bg-white';

          if (hasSubmitted) {
            if (isCorrect) {
              optionBorderColor = 'border-transparent select-none ring-2 ring-emerald-500';
              optionBgColor = 'bg-emerald-50';
            } else if (isSelected) {
              optionBorderColor = 'border-transparent select-none ring-2 ring-error';
              optionBgColor = 'bg-error-container';
            } else {
              optionBorderColor = 'border-outline-variant opacity-50';
            }
          } else if (isSelected) {
            optionBorderColor = 'border-primary border-2 shadow-sm';
            optionBgColor = 'bg-primary/5';
          }

          return (
            <div
              key={option.id}
              onClick={() => handleOptionSelect(option.id)}
              className={`border p-4 rounded-xl flex items-center gap-3.5 cursor-pointer transition-all duration-150 active:scale-[0.99] select-none ${optionBorderColor} ${optionBgColor}`}
            >
              {/* Option marker capsule */}
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-sm border shrink-0 transition-colors ${
                isSelected
                  ? 'bg-primary border-primary text-white'
                  : 'bg-surface-container-low text-on-surface-variant border-outline-variant'
              }`}>
                {option.id}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-on-surface truncate">{option.text}</p>
                <p className="text-xs text-on-surface-variant truncate font-medium mt-0.5">{option.translation}</p>
              </div>

              {/* Status checkbox indicators on submit */}
              {hasSubmitted && isCorrect && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              )}
              {hasSubmitted && isSelected && !isCorrect && (
                <AlertCircle className="w-5 h-5 text-error" />
              )}
            </div>
          );
        })}
      </div>

      {/* Floating Bottom Outcome Panel Mode */}
      <div className="fixed bottom-16 md:bottom-3 left-0 right-0 p-4 bg-white/90 backdrop-blur-md border-t border-outline-variant z-40 w-full max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto rounded-none md:rounded-2xl shadow-lg">
        {!hasSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={!selectedOptId}
            className={`w-full font-bold py-3.5 rounded-xl shadow-sm transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer ${
              selectedOptId
                ? 'bg-primary text-white hover:bg-opacity-95 active:scale-98'
                : 'bg-surface-container-low text-outline cursor-not-allowed'
            }`}
          >
            Check Answer
          </button>
        ) : (
          <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
            <div className="flex items-start gap-3">
              <div className={`p-1.5 rounded-full shrink-0 ${isSelectedCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                {isSelectedCorrect ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className={`text-base font-extrabold ${isSelectedCorrect ? 'text-emerald-800' : 'text-red-800'}`}>
                  {isSelectedCorrect ? 'MashaAllah! Waad Saxday.' : 'Isku Day Kale! Ma Saxna.'}
                </p>
                <p className="text-xs text-on-surface-variant font-medium mt-1 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-primary hover:bg-opacity-95 text-white font-bold py-3.5 rounded-xl shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{currentIdx === SAMPLE_QUIZ_QUESTIONS.length - 1 ? 'Finish Lesson' : 'Next Question'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
}
