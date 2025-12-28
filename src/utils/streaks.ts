import type { UserProgress } from '../types';
import { format, differenceInDays, parseISO } from 'date-fns';

export const updateStreak = (progress: UserProgress): UserProgress => {
  const lastStudyDate = progress.lastStudyDate 
    ? format(parseISO(progress.lastStudyDate), 'yyyy-MM-dd')
    : null;
  
  if (!lastStudyDate) {
    // First time studying
    return {
      ...progress,
      streakDays: 1,
      lastStudyDate: new Date().toISOString(),
    };
  }
  
  const lastDate = progress.lastStudyDate ? parseISO(progress.lastStudyDate) : new Date();
  const daysSinceLastStudy = differenceInDays(new Date(), lastDate);
  
  if (daysSinceLastStudy === 0) {
    // Already studied today, don't change streak
    return progress;
  } else if (daysSinceLastStudy === 1) {
    // Studied yesterday, continue streak
    return {
      ...progress,
      streakDays: progress.streakDays + 1,
      lastStudyDate: new Date().toISOString(),
    };
  } else {
    // Missed a day, reset streak
    return {
      ...progress,
      streakDays: 1,
      lastStudyDate: new Date().toISOString(),
    };
  }
};

export const checkAndAwardStreakBadges = (progress: UserProgress): string[] => {
  const newBadgeIds: string[] = [];
  const currentBadgeIds = progress.badges.map(b => b.id);
  
  if (progress.streakDays >= 3 && !currentBadgeIds.includes('streak-3')) {
    newBadgeIds.push('streak-3');
  }
  if (progress.streakDays >= 7 && !currentBadgeIds.includes('streak-7')) {
    newBadgeIds.push('streak-7');
  }
  if (progress.streakDays >= 30 && !currentBadgeIds.includes('streak-30')) {
    newBadgeIds.push('streak-30');
  }
  
  return newBadgeIds;
};

export const checkAndAwardPointBadges = (progress: UserProgress): string[] => {
  const newBadgeIds: string[] = [];
  const currentBadgeIds = progress.badges.map(b => b.id);
  
  if (progress.points >= 100 && !currentBadgeIds.includes('points-100')) {
    newBadgeIds.push('points-100');
  }
  if (progress.points >= 500 && !currentBadgeIds.includes('points-500')) {
    newBadgeIds.push('points-500');
  }
  
  return newBadgeIds;
};

