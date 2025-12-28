import type { Badge } from '../types';

export const availableBadges: Badge[] = [
  {
    id: 'first-unit',
    name: 'First Steps',
    description: 'Complete your first sound',
    icon: '👣',
  },
  {
    id: 'level-1-complete',
    name: 'Sound Master',
    description: 'Complete all 6 sounds',
    icon: '🏆',
  },
  {
    id: 'streak-3',
    name: 'On Fire',
    description: 'Study for 3 days in a row',
    icon: '🔥',
  },
  {
    id: 'streak-7',
    name: 'Week Warrior',
    description: 'Study for 7 days in a row',
    icon: '💪',
  },
  {
    id: 'streak-30',
    name: 'Monthly Hero',
    description: 'Study for 30 days in a row',
    icon: '⭐',
  },
  {
    id: 'perfect-quiz',
    name: 'Perfect Score',
    description: 'Get 100% on a unit quiz',
    icon: '💯',
  },
  {
    id: 'schedule-creator',
    name: 'Planner',
    description: 'Create your first study schedule',
    icon: '📅',
  },
  {
    id: 'points-100',
    name: 'Point Collector',
    description: 'Earn 100 points',
    icon: '🎯',
  },
  {
    id: 'points-500',
    name: 'Point Master',
    description: 'Earn 500 points',
    icon: '🎖️',
  },
  {
    id: 'daily-complete',
    name: 'Task Master',
    description: 'Complete all daily tasks',
    icon: '✅',
  },
];

export const getBadgeById = (badgeId: string): Badge | undefined => {
  return availableBadges.find(badge => badge.id === badgeId);
};

