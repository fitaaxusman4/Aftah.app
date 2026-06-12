export interface NotebookNote {
  id: string;
  category: 'vocabulary' | 'grammar' | 'correction' | 'general';
  title: string;
  content: string;
  somali?: string;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  email: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  streak: number;
  dailyGoalMins: number;
  dailyProgressSecs: number;
  starPoints: number;
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  lessonsCompleted: string[];
  quizzesCompleted: string[];
  examsCompleted: string[];
  lastLoginDate?: string;
  notebook?: NotebookNote[];
  storiesCompleted?: string[];
  quizHistory?: { score: number; total: number; level: string; date: string }[];
}

export type ActiveView =
  | 'Splash'
  | 'Onboarding'
  | 'Assessment'
  | 'Register'
  | 'Login'
  | 'Home'
  | 'Lessons'
  | 'LessonDetails'
  | 'Quiz'
  | 'Exam'
  | 'AI_Teacher'
  | 'AI_Coach'
  | 'Community'
  | 'Profile'
  | 'Settings'
  | 'Stories'
  | 'Notifications';

export interface ChatMessage {
  id: string;
  sender: 'AI' | 'User' | 'System';
  text: string;
  translation?: string;
  timestamp: string;
  isGrammarExplanation?: boolean;
}

export interface CommunityMessage {
  id: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  isAudio?: boolean;
  audioDuration?: string;
}

export interface LearningStep {
  id: string;
  title: string;
  durationInMins: number;
  status: 'Completed' | 'Next Up' | 'Locked';
  type: 'Vocabulary' | 'Pronunciation' | 'Speaking' | 'Grammar';
}

export interface QuizQuestion {
  id: number;
  questionStr: string;
  translationStr: string;
  options: {
    id: string;
    text: string;
    translation: string;
  }[];
  correctOptionId: string;
  explanation: string;
}

export interface LessonContent {
  id: string;
  title: string;
  translation: string;
  type: 'Formal' | 'Informal' | 'Default';
  tags: string[];
}

export interface DailyTask {
  id: string;
  text: string;
  translation: string;
  target: number;
  current: number;
  claimed: boolean;
  xpReward: number;
}

