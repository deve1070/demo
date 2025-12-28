import type { Subject, StudySchedule, DailyTask } from '../types';
import { differenceInDays, addDays, format, isBefore, parseISO } from 'date-fns';

export const generateSmartSchedule = (
  subjects: Subject[],
  dailyStudyHours: number,
  startDate: string,
  profileId: string
): { schedule: StudySchedule; tasks: DailyTask[] } => {
  const start = parseISO(startDate);
  const tasks: DailyTask[] = [];
  
  // Calculate total pages across all subjects
  const totalPages = subjects.reduce((sum, subj) => sum + subj.totalPages, 0);
  
  // Calculate daily allocation for each subject
  const subjectAllocations = subjects.map(subject => {
    const examDate = parseISO(subject.examDate);
    const daysUntilExam = Math.max(1, differenceInDays(examDate, start));
    const dailyPages = Math.ceil(subject.totalPages / daysUntilExam);
    const proportion = subject.totalPages / totalPages;
    const dailyTimeMinutes = Math.round(proportion * dailyStudyHours * 60);
    
    // Break into chunks of max 45 minutes
    const chunks = Math.ceil(dailyTimeMinutes / 45);
    const timePerChunk = Math.round(dailyTimeMinutes / chunks);
    
    return {
      subject,
      daysUntilExam,
      dailyPages,
      dailyTimeMinutes,
      chunks,
      timePerChunk,
    };
  });
  
  // Add English Phonics as a fixed subject (30 min daily)
  const phonicsSubject = {
    id: 'phonics',
    name: 'English Phonics',
    numberOfTopics: 1,
    totalPages: 1,
    examDate: addDays(start, 365).toISOString(), // Far future
  };
  
  // Generate tasks for the next 7 weeks (49 days) or until all exams
  const maxDate = Math.max(
    ...subjects.map(s => parseISO(s.examDate).getTime()),
    addDays(start, 49).getTime()
  );
  
  let currentDate = start;
  let currentPageNumbers: Record<string, number> = {};
  subjects.forEach(s => {
    currentPageNumbers[s.id] = 1;
  });
  
  while (currentDate.getTime() <= maxDate) {
    const dateStr = format(currentDate, 'yyyy-MM-dd');
    
    // Add tasks for each subject
    subjectAllocations.forEach(({ subject, dailyPages, timePerChunk, chunks }) => {
      if (isBefore(parseISO(subject.examDate), currentDate)) {
        return; // Skip if exam has passed
      }
      
      const startPage = currentPageNumbers[subject.id];
      const endPage = Math.min(startPage + dailyPages - 1, subject.totalPages);
      
      if (startPage <= subject.totalPages) {
        for (let chunk = 0; chunk < chunks; chunk++) {
          const taskId = `task-${subject.id}-${dateStr}-${chunk}`;
          tasks.push({
            id: taskId,
            scheduleId: '', // Will be set after schedule creation
            date: dateStr,
            subjectId: subject.id,
            subjectName: subject.name,
            topic: `Pages ${startPage}-${endPage}`,
            pages: `${startPage}-${endPage}`,
            timeAllocation: timePerChunk,
            completed: false,
          });
        }
        
        currentPageNumbers[subject.id] = endPage + 1;
      }
    });
    
    // Add phonics task (always 30 minutes)
    tasks.push({
      id: `task-phonics-${dateStr}`,
      scheduleId: '', // Will be set after schedule creation
      date: dateStr,
      subjectId: phonicsSubject.id,
      subjectName: phonicsSubject.name,
      topic: 'Practice sounds and words',
      pages: 'Daily practice',
      timeAllocation: 30,
      completed: false,
    });
    
    currentDate = addDays(currentDate, 1);
  }
  
  // Create schedule
  const scheduleId = `schedule-${Date.now()}`;
  const schedule: StudySchedule = {
    id: scheduleId,
    profileId,
    subjects: [...subjects, phonicsSubject],
    dailyStudyHours,
    startDate,
    createdAt: new Date().toISOString(),
    isActive: true,
  };
  
  // Update task schedule IDs
  tasks.forEach(task => {
    task.scheduleId = scheduleId;
  });
  
  return { schedule, tasks };
};

export const getTodaysTasks = (tasks: DailyTask[]): DailyTask[] => {
  const today = format(new Date(), 'yyyy-MM-dd');
  return tasks.filter(task => task.date === today);
};

export const getTasksForDate = (tasks: DailyTask[], date: string): DailyTask[] => {
  return tasks.filter(task => task.date === date);
};

