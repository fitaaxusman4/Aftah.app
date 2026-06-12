import React, { useState, useEffect } from 'react';
import { Sparkles, Flame, Star, BookOpen, MessageSquare, Users, User, ArrowLeft, Trophy, Bell } from 'lucide-react';
import { UserProfile, ActiveView, DailyTask } from './types';
import { SAMPLE_QUIZ_QUESTIONS, DEFAULT_DAILY_TASKS } from './data';

// Component imports
import SplashView from './components/SplashView';
import OnboardingView from './components/OnboardingView';
import OnboardingAssessmentView from './components/OnboardingAssessmentView';
import AuthView from './components/AuthView';
import HomeView from './components/HomeView';
import LessonsView from './components/LessonsView';
import QuizView from './components/QuizView';
import ExamView from './components/ExamView';
import TeacherView from './components/TeacherView';
import CoachView from './components/CoachView';
import ProfileView from './components/ProfileView';
import ReadingStoriesView from './components/ReadingStoriesView';
import NotificationsView from './components/NotificationsView';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Somali Scholar',
  email: 'scholar@aftah.so',
  level: 'Beginner',
  xp: 0,
  streak: 1,
  dailyGoalMins: 20,
  dailyProgressSecs: 0,
  starPoints: 0,
  notificationsEnabled: true,
  soundEnabled: true,
  lessonsCompleted: [],
  quizzesCompleted: [],
  examsCompleted: [],
};

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [activeView, setActiveView] = useState<ActiveView>('Splash');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => localStorage.getItem('aftah_logged_in') === 'true');
  const [isNewUser, setIsNewUser] = useState(true);
  const [dailyTasks, setDailyTasks] = useState<DailyTask[]>(DEFAULT_DAILY_TASKS);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  // Load persistence states on startup
  useEffect(() => {
    try {
      const persistedUser = localStorage.getItem('aftah_profile');
      const persistedIsNew = localStorage.getItem('aftah_is_new');
      const persistedTasks = localStorage.getItem('aftah_daily_tasks');

      if (persistedUser) {
        setProfile(JSON.parse(persistedUser));
      }
      if (persistedIsNew !== null) {
        setIsNewUser(JSON.parse(persistedIsNew));
      }
      if (persistedTasks) {
        setDailyTasks(JSON.parse(persistedTasks));
      } else {
        setDailyTasks(DEFAULT_DAILY_TASKS);
      }
    } catch (e) {
      console.error("Local storage lookup failed", e);
    }
  }, []);

  const updateProfileState = (updatedFields: Partial<UserProfile>) => {
    setProfile((prev) => {
      const result = { ...prev, ...updatedFields };
      try {
        localStorage.setItem('aftah_profile', JSON.stringify(result));
      } catch (e) {
        console.error("Storage write failed", e);
      }
      return result;
    });
  };

  const saveDailyTasks = (tasks: DailyTask[]) => {
    setDailyTasks(tasks);
    try {
      localStorage.setItem('aftah_daily_tasks', JSON.stringify(tasks));
    } catch (e) {
      console.error("Tasks write failed", e);
    }
  };

  const incrementTaskProgress = (taskType: 'words' | 'lesson' | 'quiz' | 'ask') => {
    const updated = dailyTasks.map(task => {
      if (taskType === 'words' && task.id === 'task_words') {
        const nextVal = task.current + 1;
        return { ...task, current: Math.min(task.target, nextVal) };
      }
      if (taskType === 'lesson' && task.id === 'task_lesson') {
        const nextVal = task.current + 1;
        return { ...task, current: Math.min(task.target, nextVal) };
      }
      if (taskType === 'quiz' && task.id === 'task_quiz') {
        const nextVal = task.current + 1;
        return { ...task, current: Math.min(task.target, nextVal) };
      }
      if (taskType === 'ask' && task.id === 'task_speak') {
        const nextVal = task.current + 1;
        return { ...task, current: Math.min(task.target, nextVal) };
      }
      return task;
    });
    saveDailyTasks(updated);
  };

  const handleClaimTaskReward = (taskId: string) => {
    const task = dailyTasks.find(t => t.id === taskId);
    if (task && task.current >= task.target && !task.claimed) {
      const updated = dailyTasks.map(t => t.id === taskId ? { ...t, claimed: true } : t);
      saveDailyTasks(updated);
      
      // Award XP
      addXpPoints(task.xpReward);
      triggerAudioBeep(true);
    }
  };

  const handleUpdateView = (view: ActiveView) => {
    setActiveView(view);
    try {
      localStorage.setItem('aftah_view', view);
    } catch (e) {
      console.error("Storage write failed", e);
    }
  };

  const handleAuthSuccess = (partialProfile: Partial<UserProfile>) => {
    setIsNewUser(false);
    localStorage.setItem('aftah_is_new', 'false');
    setIsLoggedIn(true);
    localStorage.setItem('aftah_logged_in', 'true');
    
    updateProfileState({
      ...partialProfile,
      xp: Math.max(profile.xp, 40),
      streak: Math.max(profile.streak, 1),
      starPoints: Math.max(profile.starPoints, 5),
    });

    if (activeView === 'Register' || activeView === 'Login' || activeView === 'Onboarding') {
      handleUpdateView('Assessment');
    } else {
      handleUpdateView('Profile');
    }
  };

  const handleLogout = () => {
    setIsNewUser(true);
    setIsLoggedIn(false);
    localStorage.removeItem('aftah_logged_in');
    localStorage.removeItem('aftah_current_email');
    updateProfileState(DEFAULT_PROFILE);
    saveDailyTasks(DEFAULT_DAILY_TASKS);
    localStorage.removeItem('aftah_is_new');
    handleUpdateView('Login');
  };

  // Callback once the interactive Quiz completes
  const handleQuizComplete = (score: number, total: number, earnedXp: number, earnedStars: number) => {
    const formattedDate = new Date().toLocaleDateString('so-SO', { day: 'numeric', month: 'short', year: 'numeric' });
    const newQuizHistory = [
      ...(profile.quizHistory || []),
      { score, total, level: profile.level || 'Beginner', date: formattedDate }
    ];

    updateProfileState({
      xp: profile.xp + earnedXp,
      starPoints: profile.starPoints + earnedStars,
      streak: profile.streak + 1,
      dailyProgressSecs: Math.min(profile.dailyGoalMins * 60, profile.dailyProgressSecs + 300), // bump 5 mins
      quizzesCompleted: [...(profile.quizzesCompleted || []), `quiz-${Date.now()}`],
      quizHistory: newQuizHistory
    });

    // Update Daily goals progression
    incrementTaskProgress('quiz');
    
    // Play correct/incorrect confirmation trigger sound
    triggerAudioBeep(score / total >= 0.7);
    handleUpdateView('Home');
  };

  // Callback once any structured syllabus lesson completes
  const handleLessonFinished = (lessonId: string) => {
    const freshLessons = profile.lessonsCompleted || [];
    if (!freshLessons.includes(lessonId)) {
      updateProfileState({
        lessonsCompleted: [...freshLessons, lessonId],
        xp: profile.xp + 50,
      });
      incrementTaskProgress('lesson');
    }
  };

  // Callback once user takes the major level exam
  const handleExamComplete = (score: number, total: number, earnedXp: number) => {
    const passed = (score / total) >= 0.7;
    const currentExams = profile.examsCompleted || [];
    const levelToSave = profile.level || 'Beginner';
    
    if (passed && !currentExams.includes(levelToSave)) {
      updateProfileState({
        examsCompleted: [...currentExams, levelToSave],
        xp: profile.xp + earnedXp,
        starPoints: profile.starPoints + 20,
      });
    } else {
      updateProfileState({
        xp: profile.xp + earnedXp,
      });
    }

    triggerAudioBeep(passed);
    handleUpdateView('Home');
  };

  const addXpPoints = (xp: number) => {
    updateProfileState({ xp: profile.xp + xp });
  };

  const addStarPoints = (stars: number) => {
    updateProfileState({ starPoints: profile.starPoints + stars });
  };

  // Global custom sound trigger matching setting
  const triggerAudioBeep = (isCorrect: boolean) => {
    if (!profile.soundEnabled || !('AudioContext' in window)) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.frequency.setValueAtTime(isCorrect ? 880 : 330, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) {
      console.log("Web audio beep failed:", e);
    }
  };

  // Render correct Canvas view screen
  const renderActiveViewContent = () => {
    switch (activeView) {
      case 'Splash':
        return (
          <SplashView
            onComplete={() => {
              if (isNewUser) {
                handleUpdateView('Onboarding');
              } else {
                handleUpdateView('Home');
              }
            }}
          />
        );
      case 'Onboarding':
        return (
          <OnboardingView
            onNext={() => handleUpdateView('Register')}
            onSkip={() => {
              setIsNewUser(false);
              localStorage.setItem('aftah_is_new', 'false');
              handleUpdateView('Assessment');
            }}
          />
        );
      case 'Assessment':
        return (
          <OnboardingAssessmentView
            onAssessmentComplete={(selectedLevel) => {
              updateProfileState({ level: selectedLevel });
              handleUpdateView('Home');
            }}
          />
        );
      case 'Register':
        return <AuthView onSuccess={handleAuthSuccess} initialMode="register" />;
      case 'Login':
        return <AuthView onSuccess={handleAuthSuccess} initialMode="login" />;
      case 'Home':
        return (
          <HomeView
            profile={profile}
            dailyTasks={dailyTasks}
            onClaimTaskReward={handleClaimTaskReward}
            onNavigateToView={handleUpdateView}
            onNavigateToSpecificLesson={(lessonId) => {
              setSelectedLessonId(lessonId);
              handleUpdateView('Lessons');
            }}
            onStartLevelExam={() => handleUpdateView('Exam')}
          />
        );
      case 'Lessons':
        return (
          <LessonsView
            profile={profile}
            activeLessonIdProp={selectedLessonId}
            onCloseLessonDetail={() => setSelectedLessonId(null)}
            onStartQuiz={() => {
              triggerAudioBeep(true);
              handleUpdateView('Quiz');
            }}
            onFinishLesson={handleLessonFinished}
            onLearnNewWord={() => incrementTaskProgress('words')}
            onUpdateProfile={updateProfileState}
          />
        );
      case 'Quiz':
        return (
          <QuizView
            onQuizComplete={(score, total, xp, stars) => {
              triggerAudioBeep(score / total >= 0.7);
              handleQuizComplete(score, total, xp, stars);
            }}
            onCancel={() => handleUpdateView('Lessons')}
          />
        );
      case 'Exam':
        return (
          <ExamView
            userLevel={profile.level || 'Beginner'}
            onExamComplete={handleExamComplete}
            onCancel={() => handleUpdateView('Home')}
          />
        );
      case 'AI_Teacher':
        return (
          <TeacherView
            profile={profile}
            onUpdateProfile={updateProfileState}
            onAddXp={addXpPoints}
            onAddStarPoints={addStarPoints}
            onAskTeacher={() => incrementTaskProgress('ask')}
          />
        );
      case 'AI_Coach':
        return (
          <CoachView
            profile={profile}
            onNavigateBack={() => handleUpdateView('Home')}
            onAddStarPoints={addStarPoints}
            onAddXp={addXpPoints}
          />
        );
      case 'Stories':
        return (
          <ReadingStoriesView
            profile={profile}
            onUpdateProfile={updateProfileState}
            onAddXp={addXpPoints}
            onNavigateBack={() => handleUpdateView('Home')}
          />
        );
      case 'Notifications':
        if (!isLoggedIn) {
          return (
            <div className="space-y-6 py-4 px-1 max-w-md sm:max-w-lg md:max-w-xl mx-auto animate-[fadeIn_0.4s_ease-out]">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-[#2563EB]/10 text-[#2563EB] rounded-full flex items-center justify-center mx-auto mb-2">
                  <User className="w-6 h-6" />
                </div>
                <h2 className="font-sans text-lg font-black text-slate-800 leading-tight">Gidhibka Farriimaha (Access Restricted)</h2>
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">Fadlan marka hore soo gal si aad u aragto farriimahaaga gaarka ah (Please log in to view your notifications).</p>
              </div>
              <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-sm">
                <AuthView onSuccess={handleAuthSuccess} initialMode="login" message="Please log in to access your profile." />
              </div>
            </div>
          );
        }
        return (
          <NotificationsView />
        );
      case 'Profile':
      case 'Settings':
        if (!isLoggedIn) {
          return (
            <div className="space-y-6 py-4 px-1 max-w-md sm:max-w-lg md:max-w-xl mx-auto animate-[fadeIn_0.4s_ease-out]">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-[#2563EB]/10 text-[#2563EB] rounded-full flex items-center justify-center mx-auto mb-2">
                  <User className="w-6 h-6" />
                </div>
                <h2 className="font-sans text-lg font-black text-slate-800 leading-tight">Soo Galitaanka Account-ka</h2>
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">Gali xogtaada si aad u faahfaahiso casharada, dhibcaha XP, iyo horumarkaaga.</p>
              </div>
              <div className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-sm">
                <AuthView onSuccess={handleAuthSuccess} initialMode="login" message="Please log in to access your profile." />
              </div>
            </div>
          );
        }
        return (
          <ProfileView
            profile={profile}
            onUpdateProfile={updateProfileState}
            onLogout={handleLogout}
          />
        );
      default:
        return (
          <HomeView
            profile={profile}
            dailyTasks={dailyTasks}
            onClaimTaskReward={handleClaimTaskReward}
            onNavigateToView={handleUpdateView}
            onNavigateToSpecificLesson={(lessonId) => {
              setSelectedLessonId(lessonId);
              handleUpdateView('Lessons');
            }}
            onStartLevelExam={() => handleUpdateView('Exam')}
          />
        );
    }
  };

  const showHeaderAndFooter =
    activeView !== 'Splash' &&
    activeView !== 'Onboarding' &&
    activeView !== 'Assessment' &&
    activeView !== 'Register' &&
    activeView !== 'Login' &&
    activeView !== 'Quiz' &&
    activeView !== 'Exam';

  return (
    <div className="min-h-screen bg-[#F0F2FC] text-[#141B2B] flex flex-col justify-center items-center sm:py-6 selection:bg-[#eeefff] selection:text-primary leading-normal antialiased">
      
      {/* Decorative Outer Shell for High Fidelity Portfolio Presences on large screens */}
      <div id="app-frame" className="w-full sm:max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl bg-white sm:border sm:border-outline-variant/30 sm:rounded-3xl shadow-none sm:shadow-2xl min-h-screen sm:min-h-[90vh] flex flex-col relative overflow-hidden">
        
        {/* Global application header of layout */}
        {showHeaderAndFooter && (
          <header className="px-5 py-3.5 bg-white border-b border-outline-variant/50 flex justify-between items-center shrink-0 sticky top-0 z-30">
            <div className="flex items-center gap-2">
              <Sparkles className="text-primary w-5 h-5" />
              <span className="font-sans font-black text-lg tracking-tight hover:opacity-80 cursor-pointer" onClick={() => handleUpdateView('Home')}>
                Aftah
              </span>
            </div>

            {/* Quick Profile stats block */}
            <div className="flex gap-3">
              <div
                className="flex items-center gap-1 bg-orange-50 border border-orange-100 text-[#ca4a02] px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer hover:bg-orange-100/60 duration-150 select-none"
                onClick={() => handleUpdateView('Profile')}
              >
                <Flame className="w-3.5 h-3.5 fill-[#ea580c] text-orange-600" />
                <span>{profile.streak}d</span>
              </div>

              <div
                className="flex items-center gap-1 bg-amber-50 border border-amber-100 text-amber-700 px-2.5 py-1 rounded-full text-xs font-extrabold cursor-pointer hover:bg-amber-100/60 duration-150 select-none"
                onClick={() => handleUpdateView('Profile')}
              >
                <Trophy className="w-3.5 h-3.5 text-amber-500" />
                <span>{profile.xp} XP</span>
              </div>
            </div>
          </header>
        )}

        {/* Dynamic Inner screens content */}
        <main className={`flex-1 p-4 sm:p-6 md:p-8 ${showHeaderAndFooter ? 'mb-16' : ''}`}>
          {renderActiveViewContent()}
        </main>

        {/* Global Navigation Bottom Bar */}
        {showHeaderAndFooter && (
          <nav className="fixed bottom-0 left-0 right-0 w-full max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto bg-white border-t border-outline-variant flex justify-around items-center h-16 z-40 shadow-inner px-2">
            
            <button
              onClick={() => handleUpdateView('Home')}
              className={`flex flex-col items-center justify-center flex-1 h-full font-bold text-[10px] transition-all cursor-pointer ${
                activeView === 'Home' || activeView === 'Stories' ? 'text-primary' : 'text-on-surface-variant hover:text-primary/70'
              }`}
            >
              <Sparkles className="w-5 h-5 mb-1" />
              <span>Home</span>
            </button>

            <button
              onClick={() => handleUpdateView('Lessons')}
              className={`flex flex-col items-center justify-center flex-1 h-full font-bold text-[10px] transition-all cursor-pointer ${
                activeView === 'Lessons' || activeView === 'LessonDetails' || activeView === 'Quiz' || activeView === 'Exam' ? 'text-primary' : 'text-on-surface-variant hover:text-primary/70'
              }`}
            >
              <BookOpen className="w-5 h-5 mb-1" />
              <span>Learn</span>
            </button>

            <button
              onClick={() => handleUpdateView('Notifications')}
              className={`flex flex-col items-center justify-center flex-1 h-full font-bold text-[10px] transition-all cursor-pointer ${
                activeView === 'Notifications' ? 'text-primary' : 'text-on-surface-variant hover:text-primary/70'
              }`}
            >
              <Bell className="w-5 h-5 mb-1" />
              <span>Notifications</span>
            </button>

            <button
              onClick={() => handleUpdateView('Profile')}
              className={`flex flex-col items-center justify-center flex-1 h-full font-bold text-[10px] transition-all cursor-pointer ${
                activeView === 'Profile' || activeView === 'Settings' ? 'text-primary' : 'text-on-surface-variant hover:text-primary/70'
              }`}
            >
              <User className="w-5 h-5 mb-1" />
              <span>Profile</span>
            </button>

          </nav>
        )}

      </div>
    </div>
  );
}
