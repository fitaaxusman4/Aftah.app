import React, { useState } from 'react';
import {
  Flame,
  BookOpen,
  ArrowRight,
  Sparkles,
  Award,
  ChevronRight,
  TrendingUp,
  MessageSquare,
  Lock,
  Compass,
  GraduationCap,
  Star,
  CheckCircle2,
  Trophy,
  Activity,
  ShieldCheck
} from 'lucide-react';
import { UserProfile, DailyTask, ActiveView } from '../types';
import { SYLLABUS_LESSONS } from '../data';

interface HomeViewProps {
  profile: UserProfile;
  dailyTasks: DailyTask[];
  onClaimTaskReward: (taskId: string) => void;
  onNavigateToView: (view: ActiveView) => void;
  onNavigateToSpecificLesson: (lessonId: string) => void;
  onStartLevelExam: () => void;
}

export default function HomeView({
  profile,
  dailyTasks,
  onClaimTaskReward,
  onNavigateToView,
  onNavigateToSpecificLesson,
  onStartLevelExam,
}: HomeViewProps) {
  const [showCoach, setShowCoach] = useState(false);
  const [coachResponse, setCoachResponse] = useState('');
  const [loadingCoach, setLoadingCoach] = useState(false);

  // Filter lessons belonging to user's selected level
  const userLevel = profile.level || 'Beginner';
  const levelSyllabus = SYLLABUS_LESSONS.filter((l) => l.level === userLevel);
  const completedLessons = levelSyllabus.filter((l) => profile.lessonsCompleted?.includes(l.id));

  // Calculate dynamic level progress percentage
  const levelProgressPct = levelSyllabus.length > 0
    ? Math.round((completedLessons.length / levelSyllabus.length) * 100)
    : 0;

  // Find next recommended lesson (First incomplete lesson in current level)
  const nextRecommendedLesson = levelSyllabus.find((l) => !profile.lessonsCompleted?.includes(l.id)) || levelSyllabus[0];
  const allLessonsCompleted = completedLessons.length === levelSyllabus.length && levelSyllabus.length > 0;

  // Level status descriptions
  const getSubTitleForLevel = () => {
    switch (userLevel) {
      case 'Beginner': return 'Dhisida aasaaska afka (Greetings, numbers, family...)';
      case 'Intermediate': return 'Naxwaha dhexda, dhagaysiga iyo qoraalka (Grammar, listening...)';
      case 'Advanced': return 'Xirfadda rasmiga ah oo af-Ingiriis dheereeya ah (Fluency, business...)';
      default: return '';
    }
  };

  const generateCustomRecommendation = async () => {
    setLoadingCoach(true);
    setCoachResponse('');
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Suggest 3 highly personalized study focus exercises for a Somali student who is in the "${userLevel}" English level. Explain clearly in both English and Somali with practical dialogues.`,
          type: 'Coach',
        }),
      });
      const data = await response.json();
      setCoachResponse(data.text);
    } catch (err) {
      setCoachResponse(
        `Macallin AI Recommendation: Concentrate on practicing "${nextRecommendedLesson?.title || 'Greetings'}". Focus on speaking every key phrase out loud in Somali and English to construct vocal muscles!`
      );
    } finally {
      setLoadingCoach(false);
    }
  };

  // Switch to Coach Sub-screen
  if (showCoach) {
    return (
      <div className="space-y-6 pb-12 animate-[fadeIn_0.4s_ease-out]">
        
        {/* Coach Top Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCoach(false)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low text-primary rounded-xl text-xs font-bold hover:bg-opacity-90 active:scale-95 duration-100 cursor-pointer"
          >
            ← Back to Home
          </button>
          <span className="text-xs font-black text-on-surface-variant uppercase tracking-wider">Aftah AI Coach</span>
        </div>

        <section className="space-y-2">
          <div className="flex items-center gap-2">
            <h1 className="font-sans text-2xl font-black text-on-surface tracking-tight">
              Assalamu Alaikum, {profile.name}!
            </h1>
            <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-lg text-[10px] font-bold">
              ★ {userLevel}
            </span>
          </div>
          <p className="font-sans text-xs text-on-surface-variant font-semibold leading-relaxed">
            Your customized Aftah coach analyzes your studying stats daily to deliver tailored advice.
          </p>
        </section>

        {/* Dynamic AI Prompt Recommendation trigger */}
        <section className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-primary/10 text-primary rounded-xl shrink-0">
              <Sparkles className="w-5 h-5 text-primary fill-primary" />
            </div>
            <div>
              <h2 className="font-sans text-base font-black text-on-surface leading-tight">Generate Smart Level Advice</h2>
              <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">Let Gemini analyze study goals for a "{userLevel}" level student.</p>
            </div>
          </div>

          <p className="text-xs text-on-surface-variant font-semibold leading-relaxed">
            Curious about what pronunciation or writing areas to drill next? Tap below to invoke personalized Somali-English tips crafted for your {userLevel} path.
          </p>

          <button
            onClick={generateCustomRecommendation}
            disabled={loadingCoach}
            className="w-full sm:w-auto px-5 py-3 bg-primary hover:bg-opacity-95 text-white text-xs font-bold rounded-xl active:scale-95 duration-100 shadow-sm disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
          >
            {loadingCoach ? (
              <span className="animate-pulse">Consulting Coach with Gemini...</span>
            ) : (
              <>
                <Compass className="w-4 h-4 animate-spin-slow" />
                <span>Request Custom Level Guidelines</span>
              </>
            )}
          </button>

          {coachResponse && (
            <div className="bg-gradient-to-br from-slate-50 to-primary/5 border border-primary/20 p-4.5 rounded-xl text-xs font-semibold whitespace-pre-wrap leading-relaxed shadow-sm font-sans text-on-surface">
              {coachResponse}
            </div>
          )}
        </section>

        {/* Practice tips gallery based on level */}
        <section className="space-y-3.5">
          <h2 className="font-sans text-xs font-black uppercase text-on-surface-variant tracking-wider">Level-Specific Study Tools</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="bg-white p-4 border border-outline-variant rounded-xl shadow-sm space-y-2">
              <span className="inline-block px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-[9px] font-black uppercase tracking-wider">
                Speak Accent
              </span>
              <h3 className="text-sm font-extrabold text-on-surface">Somali Accent Adjustments</h3>
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                Guides on managing guttural tones when transitioning from Somali letters (Saddex, Kharaab) to English sounds.
              </p>
            </div>

            <div className="bg-white p-4 border border-outline-variant rounded-xl shadow-sm space-y-2">
              <span className="inline-block px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-[9px] font-black uppercase tracking-wider">
                Writing Goals
              </span>
              <h3 className="text-sm font-extrabold text-on-surface">{userLevel} Paragraph Drills</h3>
              <p className="text-xs text-[#5C606A] font-medium leading-relaxed">
                Target writing templates designed to polish confidence blocks. Perfect matches for {userLevel} tasks!
              </p>
            </div>

          </div>
        </section>

      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12 animate-[fadeIn_0.5s_ease-out]">
      
      {/* 1. DYNAMIC WELCOME BANNER */}
      <section className="bg-[#2563EB] text-white p-5 rounded-2xl relative overflow-hidden shadow-sm flex items-center justify-between group">
        <div className="absolute -right-10 -bottom-8 text-white/5 opacity-10 pointer-events-none select-none">
          <GraduationCap size={150} />
        </div>

        <div className="z-10 space-y-2.5">
          <div className="flex items-center gap-1.5">
            <span className="bg-white/20 text-white px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
              Level: {userLevel}
            </span>
            <span className="bg-white/20 text-white px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider">
              {levelProgressPct}% Certified
            </span>
          </div>

          {allLessonsCompleted ? (
            <div className="space-y-1.5">
              <h1 className="font-sans text-lg font-extrabold tracking-tight flex items-center gap-1 text-white">
                <ShieldCheck className="w-5 h-5 text-white" />
                <span>Level syllabus completed!</span>
              </h1>
              <p className="text-white/95 text-xs font-medium leading-relaxed max-w-[260px]">
                MashaAllah! You learned all lessons for {userLevel}. Sit for the official Level Certificate Exam now!
              </p>
              <div className="pt-2">
                <button
                  onClick={onStartLevelExam}
                  className="bg-white text-[#2563EB] hover:bg-slate-50 font-black text-xs px-5 py-3 rounded-xl active:scale-95 duration-100 shadow-sm cursor-pointer"
                >
                  🚀 Take Level certification Exam (+100 XP)
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <h1 className="font-sans text-lg font-extrabold tracking-tight">
                Continue learning: {nextRecommendedLesson?.title}
              </h1>
              <p className="text-white/90 text-xs font-semibold leading-relaxed max-w-[280px]">
                Next topic: <span className="font-black text-white underline decoration-white/30">{nextRecommendedLesson?.topic}</span>. Keep building your profile streak to unlock levels!
              </p>
              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={() => onNavigateToSpecificLesson(nextRecommendedLesson?.id)}
                  className="bg-white text-[#2563EB] hover:bg-opacity-95 font-black text-xs px-5 py-2.5 rounded-xl active:scale-95 duration-100 shadow-sm cursor-pointer"
                >
                  Start Lesson
                </button>
                <span className="text-[11px] font-bold opacity-90 pl-1">{nextRecommendedLesson?.durationInMins} mins focus</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. DYNAMIC PROGRESS METRICS */}
      <section className="grid grid-cols-3 gap-3 md:gap-4">
        
        {/* Active Streak Card - Orange Gradient */}
        <div className="bg-gradient-to-br from-orange-50 to-amber-50/40 border border-orange-200/60 rounded-2xl p-3 sm:p-4.5 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs hover:shadow-sm transition-all duration-350 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-orange-300/5 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-1 z-10">
            <span className="text-[9px] sm:text-[10px] md:text-xs text-orange-800 font-extrabold uppercase tracking-wider block">
              🔥 Active Streak
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg sm:text-2xl md:text-3xl font-black text-orange-600 tracking-tight">
                {profile.streak}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-orange-950/70">Days</span>
            </div>
            <div className="text-[9px] sm:text-[10px] text-orange-950/60 font-semibold leading-tight">
              <span className="sm:hidden">Activity</span>
              <span className="hidden sm:inline">Daily consistency</span>
            </div>
          </div>
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 border border-orange-200/40 group-hover:scale-110 duration-200 shadow-2xs">
            <Flame className="w-4.5 h-4.5 md:w-5.5 md:h-5.5 fill-current text-orange-600 animate-[pulse_2s_infinite]" />
          </div>
        </div>

        {/* Star Points Card - Gold / Amber/Yellow Gradient */}
        <div className="bg-gradient-to-br from-yellow-50 to-amber-50/40 border border-yellow-200/75 rounded-2xl p-3 sm:p-4.5 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs hover:shadow-sm transition-all duration-350 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-300/5 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-1 z-10">
            <span className="text-[9px] sm:text-[10px] md:text-xs text-amber-800 font-extrabold uppercase tracking-wider block">
              ⭐ Star Points
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg sm:text-2xl md:text-3xl font-black text-amber-600 tracking-tight">
                {profile.starPoints}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-amber-950/70">Stars</span>
            </div>
            <div className="text-[9px] sm:text-[10px] text-amber-950/60 font-semibold leading-tight">
              <span className="sm:hidden">Rewards</span>
              <span className="hidden sm:inline">Milestone achievements</span>
            </div>
          </div>
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 border border-yellow-200/40 group-hover:scale-110 duration-200 shadow-2xs">
            <Star className="w-4.5 h-4.5 md:w-5.5 md:h-5.5 fill-amber-400 text-amber-600" />
          </div>
        </div>

        {/* Total XP Card - Blue Gradient */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50/40 border border-blue-200/60 rounded-2xl p-3 sm:p-4.5 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs hover:shadow-sm transition-all duration-350 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-300/5 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-1 z-10">
            <span className="text-[9px] sm:text-[10px] md:text-xs text-blue-800 font-extrabold uppercase tracking-wider block">
              🏆 Total XP
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg sm:text-2xl md:text-3xl font-black text-blue-600 tracking-tight">
                {profile.xp}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-blue-950/70">Points</span>
            </div>
            <div className="text-[9px] sm:text-[10px] text-blue-950/60 font-semibold leading-tight">
              <span className="sm:hidden">Progress</span>
              <span className="hidden sm:inline">Learning progress</span>
            </div>
          </div>
          <div className="w-9 h-9 md:w-11 md:h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200/40 group-hover:scale-110 duration-200 shadow-2xs">
            <Trophy className="w-4.5 h-4.5 md:w-5.5 md:h-5.5 text-blue-600" />
          </div>
        </div>

      </section>

      {/* Responsive layout wrapper: Split into 2 columns on wide/desktop computers and single layout on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Daily Tasks and Quick Modules (Takes 5 out of 12 columns on large screens) */}
        <div className="space-y-6 lg:col-span-5">

          {/* 3. DYNAMIC DAILY LEARNING TASKS SYSTEM */}
          <section className="bg-surface-container-lowest border border-outline-variant p-5 rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            <div>
              <h2 className="font-sans text-base font-black text-on-surface leading-none">Manta (Daily Tasks)</h2>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mt-0.5">Earn XP for daily study goals</p>
            </div>
          </div>
          <span className="bg-[#eeefff] text-primary px-2 py-0.5 rounded-full text-[10px] font-black">
            {dailyTasks.filter((t) => t.claimed).length} of {dailyTasks.length} Claimed
          </span>
        </div>

        {/* Dynamic task list loops */}
        <div className="space-y-2.5">
          {dailyTasks.map((task) => {
            const isCompleted = task.current >= task.target;
            const progressPct = Math.round((task.current / task.target) * 100);

            return (
              <div
                key={task.id}
                className={`p-3.5 border rounded-xl space-y-2.5 transition-all duration-150 ${
                  task.claimed
                    ? 'bg-slate-50/50 border-outline-variant/40 opacity-70'
                    : isCompleted
                    ? 'bg-emerald-50/30 border-emerald-300'
                    : 'bg-white border-outline-variant'
                }`}
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="min-w-0">
                    <h4 className={`text-xs font-extrabold text-[#1B1B1F] ${task.claimed ? 'line-through text-on-surface-variant' : ''}`}>
                      {task.text}
                    </h4>
                    <p className="text-[10px] text-on-surface-variant font-semibold mt-0.5">{task.translation}</p>
                  </div>

                  {/* Right side check / button trigger status */}
                  {task.claimed ? (
                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md self-center">
                      Claimed ✓
                    </span>
                  ) : isCompleted ? (
                    <button
                      onClick={() => onClaimTaskReward(task.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-black px-3 py-1.5 rounded-lg active:scale-95 duration-100 shadow-sm shrink-0 cursor-pointer animate-[pulse_1.5s_infinite]"
                    >
                      Claim +{task.xpReward} XP
                    </button>
                  ) : (
                    <span className="text-[10px] font-black text-on-surface-variant bg-surface-container-low px-2 py-0.5 rounded-md shrink-0 self-center">
                      {task.current} / {task.target}
                    </span>
                  )}
                </div>

                {/* Progress bar indicator */}
                {!task.claimed && (
                  <div className="space-y-1">
                    <div className="w-full bg-surface-container-low h-1 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${isCompleted ? 'bg-emerald-500' : 'bg-primary'}`}
                        style={{ width: `${progressPct}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. BENTO GRID QUICK ACCESS MODULES */}
      <section className="space-y-3">
        <h2 className="font-sans text-xs font-black uppercase tracking-wider text-on-surface-variant px-1">Quick Access Modules</h2>
        <div className="grid grid-cols-3 gap-3">
          
          {/* AI Teacher */}
          <div
            onClick={() => onNavigateToView('AI_Teacher')}
            className="bg-blue-50/50 border border-blue-200/60 p-3 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-105 duration-200 shadow-2xs">
              <Sparkles className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-[10px] sm:text-xs font-black text-slate-800">AI Teacher</span>
          </div>

          {/* AI Coach */}
          <div
            onClick={() => onNavigateToView('AI_Coach')}
            className="bg-orange-50/50 border border-orange-200/60 p-3 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:bg-orange-50 hover:border-orange-300 transition-all duration-200 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center group-hover:scale-105 duration-200 shadow-2xs">
              <Compass className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-[10px] sm:text-xs font-black text-slate-800">AI Coach</span>
          </div>

          {/* Quiz */}
          <div
            onClick={() => onNavigateToView('Lessons')}
            className="bg-emerald-50/50 border border-emerald-200/60 p-3 rounded-2xl flex flex-col items-center justify-center text-center gap-2 hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-200 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center group-hover:scale-105 duration-200 shadow-2xs">
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="text-[10px] sm:text-xs font-black text-slate-800">Level Quiz</span>
          </div>

        </div>

        {/* Reading Stories Featured Card */}
        <div
          onClick={() => onNavigateToView('Stories')}
          className="bg-gradient-to-r from-blue-50 to-[#DBEAFE]/30 border border-[#2563EB]/20 p-4 rounded-xl flex items-center justify-between gap-3 hover:from-[#DBEAFE]/20 hover:to-blue-50 hover:border-[#2563EB] transition-all duration-200 cursor-pointer group shadow-2xs mt-1"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center group-hover:scale-105 duration-200 shrink-0">
              <BookOpen className="w-5.5 h-5.5 text-[#2563EB]" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black text-slate-800">Reading Stories</span>
                <span className="bg-[#2563EB] text-white text-[8px] font-black px-1.5 py-0.5 rounded-sm uppercase tracking-wider animate-pulse">NEW</span>
              </div>
              <p className="text-[10px] text-slate-500 font-semibold leading-tight">Improve reading, vocabulary, and direct comprehension.</p>
            </div>
          </div>
          <div className="text-[#2563EB] group-hover:translate-x-1 duration-150 shrink-0">
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </section>

        </div>

        {/* Right Column: Learning Path (Takes 7 out of 12 columns on large screens) */}
        <div className="space-y-6 lg:col-span-7">

          {/* 5. DYNAMIC INTERACTIVE LEARNING PATH MAP */}
          <section className="space-y-4">
        <div>
          <h2 className="font-sans text-xs font-black uppercase tracking-wider text-on-surface-variant px-1">My English Learning Path</h2>
          <p className="text-[11px] text-on-surface-variant font-medium px-1 mt-0.5">{getSubTitleForLevel()}</p>
        </div>

        <div className="bg-white border border-outline-variant rounded-2xl p-4.5 space-y-4 shadow-sm relative">
          
          {/* Connector Lane background line */}
          <div className="absolute left-7 top-7 bottom-7 w-0.5 bg-slate-200 pointer-events-none"></div>

          {levelSyllabus.map((lesson, idx) => {
            const isDone = profile.lessonsCompleted?.includes(lesson.id);
            const isNext = !isDone && (idx === 0 || profile.lessonsCompleted?.includes(levelSyllabus[idx - 1]?.id));
            const isLock = !isDone && !isNext;

            return (
              <div
                key={lesson.id}
                onClick={() => {
                  if (!isLock) {
                    onNavigateToSpecificLesson(lesson.id);
                  }
                }}
                className={`relative flex items-center gap-4.5 p-3 rounded-xl transition-all duration-150 cursor-pointer select-none ${
                  isDone
                    ? 'hover:bg-emerald-50/10'
                    : isNext
                    ? 'bg-primary/5 hover:bg-primary/10 border border-primary/20 shadow-sm'
                    : 'opacity-50 cursor-not-allowed'
                }`}
              >
                
                {/* Node Status Indicator Circle Circle */}
                <div className={`w-6.5 h-6.5 rounded-full flex items-center justify-center z-10 font-bold text-xs shrink-0 ${
                  isDone
                    ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                    : isNext
                    ? 'bg-primary text-white ring-4 ring-primary-container animate-[pulse_2s_infinite]'
                    : 'bg-slate-200 text-[#5C606A]'
                }`}>
                  {isDone ? '✓' : idx + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-extrabold text-[#1B1B1F] truncate leading-tight flex items-center gap-1.5">
                    <span>{lesson.title}</span>
                    {isNext && <span className="text-[9px] bg-primary text-white px-2 py-0.5 rounded-full inline-block">Active</span>}
                  </h4>
                  <p className="text-[10px] text-on-surface-variant font-semibold mt-0.5 italic truncate">{lesson.translation}</p>
                </div>

                <div className="shrink-0">
                  {isLock ? (
                    <Lock className="w-3.5 h-3.5 text-outline" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-primary" />
                  )}
                </div>

              </div>
            );
          })}

          {/* Level Exam Node */}
          <div
            onClick={allLessonsCompleted ? onStartLevelExam : undefined}
            className={`relative flex items-center gap-4.5 p-3 rounded-xl transition-all duration-150 select-none ${
              allLessonsCompleted
                ? 'bg-amber-100/30 hover:bg-amber-100/50 border border-amber-300 shadow-sm cursor-pointer'
                : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <div className={`w-6.5 h-6.5 rounded-full flex items-center justify-center z-10 font-bold text-xs shrink-0 ${
              allLessonsCompleted
                ? 'bg-amber-500 text-white ring-4 ring-amber-100 animate-[pulse_1.5s_infinite]'
                : 'bg-slate-200 text-[#5C606A]'
            }`}>
              👑
            </div>

            <div className="flex-grow min-w-0">
              <h4 className={`text-xs font-extrabold ${allLessonsCompleted ? 'text-amber-800' : 'text-[#1B1B1F]'} truncate leading-tight`}>
                Official {userLevel} Exam
              </h4>
              <p className="text-[10px] text-on-surface-variant font-semibold mt-0.5 italic truncate">Sit for Certification and +100 XP</p>
            </div>

            <div className="shrink-0">
              {allLessonsCompleted ? (
                <ShieldCheck className="w-5 h-5 text-amber-500" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-outline" />
              )}
            </div>
          </div>

        </div>
      </section>

        </div> {/* Close lg:col-span-7 */}
      </div> {/* Close grid */}

    </div>
  );
}
