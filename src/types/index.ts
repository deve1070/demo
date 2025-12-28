// User Profile Types
export interface Profile {
  id: string;
  name: string;
  age: number;
  classLevel: number; // 1-8
  createdAt: string;
}

// Phonics Types
export interface PhonicsSound {
  letter: string; // IPA symbol, e.g., "/s/"
  graphemeDisplay: string; // Letter(s) display, e.g., "S s", "ch", "ai"
  pureSoundText: string; // Text string for pure sound playback (fallback if audio fails)
  pureAudioSrc?: string; // Path to pre-recorded MP3 file (e.g., "/recording/sound_ae.mp3")
  audioUrl?: string; // Legacy field (kept for backward compatibility)
  exampleWords: string[];
  description?: string;
}

export interface PhonicsUnit {
  id: string;
  sound: PhonicsSound;
  level: number;
  order: number;
}

export interface PhonicsProgress {
  level: number;
  completedUnits: string[]; // unit IDs
  currentUnit?: string;
  totalScore: number;
  passedUnits: string[]; // unit IDs that passed with 80%+
}

export interface QuizQuestion {
  id: string;
  type: 'speak' | 'write';
  word: string;
  question: string;
  answer?: string; // user's answer
  isCorrect?: boolean;
}

export interface UnitQuiz {
  unitId: string;
  questions: QuizQuestion[];
  score: number;
  completed: boolean;
}

// Study Schedule Types
export interface Subject {
  id: string;
  name: string;
  numberOfTopics: number;
  totalPages: number;
  examDate: string; // ISO date string
}

export interface StudySchedule {
  id: string;
  profileId: string;
  subjects: Subject[];
  dailyStudyHours: number;
  startDate: string; // ISO date string
  createdAt: string;
  isActive: boolean;
}

export interface DailyTask {
  id: string;
  scheduleId: string;
  date: string; // ISO date string
  subjectId: string;
  subjectName: string;
  topic: string;
  pages: string; // e.g., "1-5"
  timeAllocation: number; // minutes
  completed: boolean;
}

export interface DailyChecklist {
  date: string;
  tasks: DailyTask[];
  completedCount: number;
  totalCount: number;
}

// Gamification Types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface UserProgress {
  profileId: string;
  points: number;
  streakDays: number;
  lastStudyDate?: string;
  badges: Badge[];
  totalStudyMinutes: number;
}

// Motivation Quotes
export interface MotivationQuote {
  text: string;
  author?: string;
}


