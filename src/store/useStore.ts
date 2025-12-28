import { create } from 'zustand';
import type { Profile, PhonicsProgress, UserProgress, StudySchedule, DailyTask } from '../types';
import { getRandomQuote } from '../data/motivationQuotes';

interface AppState {
  // Profile
  currentProfile: Profile | null;
  profiles: Profile[];
  
  // Progress
  phonicsProgress: PhonicsProgress | null;
  userProgress: UserProgress | null;
  
  // Schedules
  schedules: StudySchedule[];
  currentSchedule: StudySchedule | null;
  dailyTasks: DailyTask[];
  
  // UI
  currentQuote: { text: string; author?: string };
  
  // Actions
  setCurrentProfile: (profile: Profile | null) => void;
  addProfile: (profile: Profile) => void;
  loadProfiles: () => void;
  saveProfile: (profile: Profile) => void;
  
  setPhonicsProgress: (progress: PhonicsProgress) => void;
  loadPhonicsProgress: (profileId: string) => void;
  savePhonicsProgress: (profileId: string, progress: PhonicsProgress) => void;
  
  setUserProgress: (progress: UserProgress) => void;
  loadUserProgress: (profileId: string) => void;
  saveUserProgress: (profileId: string, progress: UserProgress) => void;
  
  addSchedule: (schedule: StudySchedule) => void;
  setCurrentSchedule: (schedule: StudySchedule | null) => void;
  loadSchedules: (profileId: string) => void;
  saveSchedules: (profileId: string, schedules: StudySchedule[]) => void;
  
  setDailyTasks: (tasks: DailyTask[]) => void;
  loadDailyTasks: (profileId: string) => void;
  saveDailyTasks: (profileId: string, tasks: DailyTask[]) => void;
  
  updateDailyTask: (taskId: string, completed: boolean) => void;
  
  refreshQuote: () => void;
}

const STORAGE_KEYS = {
  PROFILES: 'phonics_ethiopia_profiles',
  PHONICS_PROGRESS: (id: string) => `phonics_progress_${id}`,
  USER_PROGRESS: (id: string) => `user_progress_${id}`,
  SCHEDULES: (id: string) => `schedules_${id}`,
  DAILY_TASKS: (id: string) => `daily_tasks_${id}`,
};

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  currentProfile: null,
  profiles: [],
  phonicsProgress: null,
  userProgress: null,
  schedules: [],
  currentSchedule: null,
  dailyTasks: [],
  currentQuote: getRandomQuote(),
  
  // Profile actions
  setCurrentProfile: (profile) => {
    set({ currentProfile: profile });
    if (profile) {
      const state = get();
      state.loadPhonicsProgress(profile.id);
      state.loadUserProgress(profile.id);
      state.loadSchedules(profile.id);
      state.loadDailyTasks(profile.id);
    }
  },
  
  addProfile: (profile) => {
    const profiles = [...get().profiles, profile];
    set({ profiles });
    localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
    get().setCurrentProfile(profile);
    
    // Initialize progress for new profile
    const initialPhonicsProgress: PhonicsProgress = {
      level: 1,
      completedUnits: [],
      totalScore: 0,
      passedUnits: [],
    };
    get().savePhonicsProgress(profile.id, initialPhonicsProgress);
    get().setPhonicsProgress(initialPhonicsProgress);
    
    const initialUserProgress: UserProgress = {
      profileId: profile.id,
      points: 0,
      streakDays: 0,
      badges: [],
      totalStudyMinutes: 0,
    };
    get().saveUserProgress(profile.id, initialUserProgress);
    get().setUserProgress(initialUserProgress);
  },
  
  loadProfiles: () => {
    const stored = localStorage.getItem(STORAGE_KEYS.PROFILES);
    if (stored) {
      const profiles = JSON.parse(stored);
      set({ profiles });
    }
  },
  
  saveProfile: (profile) => {
    const profiles = get().profiles.map(p => p.id === profile.id ? profile : p);
    set({ profiles });
    localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
    if (get().currentProfile?.id === profile.id) {
      set({ currentProfile: profile });
    }
  },
  
  // Phonics progress actions
  setPhonicsProgress: (progress) => set({ phonicsProgress: progress }),
  
  loadPhonicsProgress: (profileId) => {
    const stored = localStorage.getItem(STORAGE_KEYS.PHONICS_PROGRESS(profileId));
    if (stored) {
      const progress = JSON.parse(stored);
      set({ phonicsProgress: progress });
    } else {
      const initial: PhonicsProgress = {
        level: 1,
        completedUnits: [],
        totalScore: 0,
        passedUnits: [],
      };
      set({ phonicsProgress: initial });
    }
  },
  
  savePhonicsProgress: (profileId, progress) => {
    localStorage.setItem(STORAGE_KEYS.PHONICS_PROGRESS(profileId), JSON.stringify(progress));
    set({ phonicsProgress: progress });
  },
  
  // User progress actions
  setUserProgress: (progress) => set({ userProgress: progress }),
  
  loadUserProgress: (profileId) => {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS(profileId));
    if (stored) {
      const progress = JSON.parse(stored);
      set({ userProgress: progress });
    } else {
      const initial: UserProgress = {
        profileId,
        points: 0,
        streakDays: 0,
        badges: [],
        totalStudyMinutes: 0,
      };
      set({ userProgress: initial });
    }
  },
  
  saveUserProgress: (profileId, progress) => {
    localStorage.setItem(STORAGE_KEYS.USER_PROGRESS(profileId), JSON.stringify(progress));
    set({ userProgress: progress });
  },
  
  // Schedule actions
  addSchedule: (schedule) => {
    const state = get();
    const schedules = [...state.schedules, schedule];
    set({ schedules });
    if (state.currentProfile) {
      state.saveSchedules(state.currentProfile.id, schedules);
    }
  },
  
  setCurrentSchedule: (schedule) => set({ currentSchedule: schedule }),
  
  loadSchedules: (profileId) => {
    const stored = localStorage.getItem(STORAGE_KEYS.SCHEDULES(profileId));
    if (stored) {
      const schedules = JSON.parse(stored);
      set({ schedules });
      const active = schedules.find((s: StudySchedule) => s.isActive) || null;
      set({ currentSchedule: active });
    }
  },
  
  saveSchedules: (profileId, schedules) => {
    localStorage.setItem(STORAGE_KEYS.SCHEDULES(profileId), JSON.stringify(schedules));
    set({ schedules });
  },
  
  // Daily tasks actions
  setDailyTasks: (tasks) => set({ dailyTasks: tasks }),
  
  loadDailyTasks: (profileId) => {
    const stored = localStorage.getItem(STORAGE_KEYS.DAILY_TASKS(profileId));
    if (stored) {
      const tasks = JSON.parse(stored);
      set({ dailyTasks: tasks });
    }
  },
  
  saveDailyTasks: (profileId, tasks) => {
    localStorage.setItem(STORAGE_KEYS.DAILY_TASKS(profileId), JSON.stringify(tasks));
    set({ dailyTasks: tasks });
  },
  
  updateDailyTask: (taskId, completed) => {
    const state = get();
    const tasks = state.dailyTasks.map(task => 
      task.id === taskId ? { ...task, completed } : task
    );
    set({ dailyTasks: tasks });
    if (state.currentProfile) {
      state.saveDailyTasks(state.currentProfile.id, tasks);
    }
  },
  
  refreshQuote: () => set({ currentQuote: getRandomQuote() }),
}));

