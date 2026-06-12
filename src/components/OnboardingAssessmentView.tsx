import React, { useState } from 'react';
import { Award, Sparkles, GraduationCap, ChevronRight, Check, CheckCircle, ArrowRight, BookOpen, AlertCircle } from 'lucide-react';
import { PLACEMENT_QUESTIONS } from '../data';
import { UserProfile, QuizQuestion } from '../types';

interface OnboardingAssessmentViewProps {
  onAssessmentComplete: (selectedLevel: 'Beginner' | 'Intermediate' | 'Advanced') => void;
}

export default function OnboardingAssessmentView({ onAssessmentComplete }: OnboardingAssessmentViewProps) {
  const [assessmentMode, setAssessmentMode] = useState<'decision' | 'manual' | 'quiz' | 'result'>('decision');
  const [selectedManualLevel, setSelectedManualLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced' | null>(null);
  
  // Placement Quiz states
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // Recommended level state after quiz
  const [recommendedLevel, setRecommendedLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');

  // Triggered when manual selection is confirmed
  const handleConfirmManual = () => {
    if (selectedManualLevel) {
      onAssessmentComplete(selectedManualLevel);
    }
  };

  // Handle option select in quiz
  const handleOptionSelect = (optionId: string) => {
    if (isAnswerChecked) return;
    setSelectedOption(optionId);
  };

  // Submit answer in quiz
  const handleCheckAnswer = () => {
    if (!selectedOption || isAnswerChecked) return;
    setIsAnswerChecked(true);

    const question = PLACEMENT_QUESTIONS[quizIdx];
    if (selectedOption === question.correctOptionId) {
      setQuizScore((prev) => prev + 1);
    }
  };

  // Move to next question or show results
  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswerChecked(false);

    if (quizIdx < PLACEMENT_QUESTIONS.length - 1) {
      setQuizIdx(quizIdx + 1);
    } else {
      // Calculate recommendation based on score
      // PLACEMENT_QUESTIONS has 3 questions.
      // 0-1 correct -> Beginner
      // 2 correct -> Intermediate
      // 3 correct -> Advanced
      const finalScore = quizScore + (selectedOption === PLACEMENT_QUESTIONS[quizIdx].correctOptionId ? 1 : 0);
      let level: 'Beginner' | 'Intermediate' | 'Advanced' = 'Beginner';
      if (finalScore === 2) {
        level = 'Intermediate';
      } else if (finalScore === 3) {
        level = 'Advanced';
      }
      setRecommendedLevel(level);
      setAssessmentMode('result');
    }
  };

  const currentQuestion: QuizQuestion = PLACEMENT_QUESTIONS[quizIdx];

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] px-4 py-6 w-full max-w-lg mx-auto">
      
      {/* 1. DECISION SCREEN */}
      {assessmentMode === 'decision' && (
        <div className="w-full space-y-6 text-center animate-[fadeIn_0.4s_ease-out]">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
            <GraduationCap className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="font-sans text-2xl font-black text-on-surface tracking-tight">Onboarding Assessment</h2>
            <p className="text-sm text-primary font-bold">Xaqiiji Heerkaaga Ingiriisiga</p>
            <p className="text-xs text-on-surface-variant font-medium max-w-sm mx-auto leading-relaxed">
              Asc! To offer the best syllabus, we must understand your starting point. You can either select your level directly or practice a brief 3-question placement quiz!
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {/* Take Quiz Button */}
            <button
              onClick={() => {
                setQuizIdx(0);
                setSelectedOption(null);
                setIsAnswerChecked(false);
                setQuizScore(0);
                setAssessmentMode('quiz');
              }}
              className="w-full bg-primary hover:bg-opacity-95 text-white font-bold py-4 rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 hover:gap-3 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300" />
              <span>Take Placement Quiz (~2 mins)</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Choose Manually Trigger */}
            <button
              onClick={() => setAssessmentMode('manual')}
              className="w-full bg-white border border-outline-variant text-[#1B1B1F] font-bold py-3.5 rounded-2xl transition-all hover:bg-slate-50 duration-150 cursor-pointer"
            >
              I prefer choosing manually
            </button>
          </div>
        </div>
      )}

      {/* 2. MANUAL SELECT LEVEL */}
      {assessmentMode === 'manual' && (
        <div className="w-full space-y-6 animate-[fadeIn_0.4s_ease-out]">
          <div className="text-center space-y-2">
            <h2 className="font-sans text-2xl font-black text-on-surface">Select English Level</h2>
            <p className="text-xs text-on-surface-variant font-medium">Choose whichever best reflects your confidence.</p>
          </div>

          <div className="space-y-3">
            {[
              {
                id: 'Beginner',
                title: 'Beginner (Heerka Koowaad)',
                desc: 'Alphabet, simple phrases, greetings, numbers, family vocab. Ideal for total beginners.',
              },
              {
                id: 'Intermediate',
                title: 'Intermediate (Heerka Dhexe)',
                desc: 'Grammar tenses, situational writing, paragraph composition, active listening.',
              },
              {
                id: 'Advanced',
                title: 'Advanced (Heerka Sare)',
                desc: 'Complex conditionals, idiom fluency, business pitching, discussions & debates.',
              }
            ].map((lvl) => {
              const isSelected = selectedManualLevel === lvl.id;
              return (
                <div
                  key={lvl.id}
                  onClick={() => setSelectedManualLevel(lvl.id as any)}
                  className={`border p-4.5 rounded-2xl cursor-pointer transition-all duration-150 relative ${
                    isSelected
                      ? 'border-primary border-2 bg-primary/5 shadow-sm'
                      : 'border-outline-variant hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center mt-0.5 shrink-0 ${
                      isSelected ? 'border-primary bg-primary text-white' : 'border-outline text-transparent'
                    }`}>
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-on-surface leading-snug">{lvl.title}</h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-1 font-medium">{lvl.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 flex gap-3">
            <button
              onClick={() => setAssessmentMode('decision')}
              className="flex-1 py-3 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Back
            </button>
            <button
              onClick={handleConfirmManual}
              disabled={!selectedManualLevel}
              className={`flex-2 py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all text-center cursor-pointer ${
                selectedManualLevel
                  ? 'bg-primary text-white hover:bg-opacity-95'
                  : 'bg-surface-container-low text-outline cursor-not-allowed'
              }`}
            >
              Apply Selection
            </button>
          </div>
        </div>
      )}

      {/* 3. DYNAMIC PLACEMENT ASSESSMENT QUIZ */}
      {assessmentMode === 'quiz' && (
        <div className="w-full space-y-6 animate-[fadeIn_0.4s_ease-out]">
          <div className="flex justify-between items-center text-xs font-bold text-on-surface-variant uppercase tracking-wider">
            <span>PLACEMENT IN PROGRESS</span>
            <span className="bg-primary/15 text-primary px-2.5 py-0.5 rounded-full">
              Q {quizIdx + 1} OF {PLACEMENT_QUESTIONS.length}
            </span>
          </div>

          <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-primary h-full rounded-full transition-all duration-300"
              style={{ width: `${((quizIdx + (isAnswerChecked ? 1 : 0)) / PLACEMENT_QUESTIONS.length) * 100}%` }}
            ></div>
          </div>

          {/* Question card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm space-y-3">
            <div className="text-[10px] font-black uppercase tracking-widest text-[#2563EB] bg-[#2563EB]/10 border border-[#2563EB]/20 rounded px-2 py-0.5 w-fit">
              Assess Grammar & Vocab
            </div>
            <h3 className="font-sans text-lg font-bold text-on-surface leading-snug">
              {currentQuestion.questionStr}
            </h3>
            <p className="font-sans text-xs text-on-surface-variant italic font-semibold">
              {currentQuestion.translationStr}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              const isCorrectOpt = opt.id === currentQuestion.correctOptionId;
              
              let borderColor = 'border-outline-variant';
              let bgColor = 'bg-white';

              if (isAnswerChecked) {
                if (isCorrectOpt) {
                  borderColor = 'border-transparent ring-2 ring-emerald-500';
                  bgColor = 'bg-emerald-50/60';
                } else if (isSelected) {
                  borderColor = 'border-transparent ring-2 ring-error';
                  bgColor = 'bg-red-50/60';
                } else {
                  borderColor = 'border-outline-variant opacity-60';
                }
              } else if (isSelected) {
                borderColor = 'border-primary border-2 shadow-sm';
                bgColor = 'bg-primary/5';
              }

              return (
                <div
                  key={opt.id}
                  onClick={() => handleOptionSelect(opt.id)}
                  className={`border p-4 rounded-xl flex items-center justify-between cursor-pointer transition-transform duration-100 active:scale-99 select-none ${borderColor} ${bgColor}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg border font-black flex items-center justify-center text-xs shrink-0 ${
                      isSelected ? 'bg-primary border-primary text-white' : 'bg-surface-container-low text-on-surface-variant border-outline-variant'
                    }`}>
                      {opt.id}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-on-surface">{opt.text}</p>
                      <p className="text-[11px] text-on-surface-variant font-semibold mt-0.5">{opt.translation}</p>
                    </div>
                  </div>
                  {isAnswerChecked && isCorrectOpt && <CheckCircle className="w-5 h-5 text-emerald-600" />}
                  {isAnswerChecked && isSelected && !isCorrectOpt && <AlertCircle className="w-5 h-5 text-error" />}
                </div>
              );
            })}
          </div>

          {/* Bottom checking/nav segment */}
          <div className="pt-2">
            {!isAnswerChecked ? (
              <button
                onClick={handleCheckAnswer}
                disabled={!selectedOption}
                className={`w-full font-bold py-3.5 rounded-xl shadow-sm transition-all text-center cursor-pointer ${
                  selectedOption
                    ? 'bg-primary text-white hover:bg-opacity-95 active:scale-98'
                    : 'bg-surface-container-low text-outline cursor-not-allowed'
                }`}
              >
                Submit Answer
              </button>
            ) : (
              <div className="space-y-4">
                <div className="p-3.5 bg-surface-container-low rounded-xl text-xs space-y-1 font-medium leading-relaxed border border-outline-variant/50">
                  <span className="text-primary font-black uppercase tracking-wider block">Sharaha (Explanation):</span>
                  <p className="text-on-surface-variant font-semibold leading-relaxed">{currentQuestion.explanation}</p>
                </div>
                <button
                  onClick={handleNextQuestion}
                  className="w-full bg-primary hover:bg-opacity-95 text-white font-bold py-3.5 rounded-xl shadow-md active:scale-98 transition-all flex items-center justify-center gap-2 hover:gap-3 cursor-pointer"
                >
                  <span>{quizIdx === PLACEMENT_QUESTIONS.length - 1 ? 'See Results' : 'Next Question'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. RESULTS / EVALUATION RECOMMENDATION SCREEN */}
      {assessmentMode === 'result' && (
        <div className="w-full space-y-6 text-center animate-[fadeIn_0.4s_ease-out]">
          <div className="relative inline-block">
            <div className="w-24 h-24 bg-[#2563EB]/10 border border-[#2563EB]/20 rounded-full flex items-center justify-center mx-auto shadow-sm animate-[float_4s_ease-in-out_infinite]">
              <Award className="w-12 h-12 text-[#2563EB]" />
            </div>
            <span className="absolute top-0 right-0 bg-white border border-slate-250 text-slate-700 p-1 rounded-full text-xs shadow-sm">⭐</span>
          </div>

          <div className="space-y-2">
            <h2 className="font-sans text-2xl font-black text-on-surface">Evaluation Complete!</h2>
            <p className="text-sm font-semibold text-primary">Waxaad dhamaysay Qiimayntii Koowaad</p>
            <p className="text-sm text-on-surface-variant font-bold">
              Your Placement Score: <span className="text-emerald-600 font-extrabold">{quizScore} / {PLACEMENT_QUESTIONS.length}</span>
            </p>
          </div>

          {/* Dynamic recommended segment based on answers */}
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 border-2 border-primary/20 rounded-2xl p-5 text-center space-y-2 max-w-sm mx-auto shadow-sm">
            <div className="text-[10px] font-black uppercase tracking-widest text-primary bg-white border border-primary/20 px-2.5 py-0.5 rounded-full w-fit mx-auto">
              Aftah Recommendation
            </div>
            <p className="font-sans text-xl font-black text-on-surface">{recommendedLevel}</p>
            <p className="text-xs text-on-surface-variant font-semibold leading-relaxed">
              Based on your answers, we recommend starting at the <strong className="text-primary">{recommendedLevel}</strong> level to optimize your English growth.
            </p>
          </div>

          <p className="text-[11px] text-on-surface-variant font-bold max-w-xs mx-auto leading-normal">
            🎁 Complete onboarding and earn a startup award of <span className="text-[#2563EB] font-black">+100 Welcome XP</span>!
          </p>

          <button
            onClick={() => onAssessmentComplete(recommendedLevel)}
            className="w-full bg-primary hover:bg-opacity-95 text-white font-bold py-4 rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 hover:gap-3 cursor-pointer"
          >
            <span>Confirm and Start Learning</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

    </div>
  );
}
