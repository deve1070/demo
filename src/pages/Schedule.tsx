import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Plus, List, Grid } from 'lucide-react';
import CalendarComponent from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useStore } from '../store/useStore';
import type { Subject } from '../types';
import ScheduleForm from '../components/schedule/ScheduleForm';
import { generateSmartSchedule, getTasksForDate } from '../utils/schedule';
import { format, parseISO } from 'date-fns';
import Navigation from '../components/Navigation';
import { getBadgeById } from '../data/badges';
import Mascot from '../components/Mascot';

type ViewMode = 'create' | 'weekly' | 'calendar' | 'list';

export default function Schedule() {
  const navigate = useNavigate();
  const {
    currentProfile,
    schedules,
    currentSchedule,
    dailyTasks,
    addSchedule,
    setCurrentSchedule,
    saveSchedules,
    setDailyTasks,
    saveDailyTasks,
    userProgress,
    saveUserProgress,
    setUserProgress,
  } = useStore();
  
  const [viewMode, setViewMode] = useState<ViewMode>('weekly');
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  useEffect(() => {
    if (!currentProfile) {
      navigate('/');
    }
  }, [currentProfile, navigate]);
  
  if (!currentProfile) return null;
  
  const handleCreateSchedule = (subjects: Subject[], dailyHours: number, startDate: string) => {
    const { schedule, tasks } = generateSmartSchedule(
      subjects,
      dailyHours,
      startDate,
      currentProfile.id
    );
    
    // Deactivate other schedules
    const updatedSchedules = schedules.map(s => ({ ...s, isActive: false }));
    updatedSchedules.push(schedule);
    
    addSchedule(schedule);
    saveSchedules(currentProfile.id, updatedSchedules);
    setCurrentSchedule(schedule);
    
    // Combine with existing tasks and save
    const allTasks = [...dailyTasks, ...tasks];
    setDailyTasks(allTasks);
    saveDailyTasks(currentProfile.id, allTasks);
    
    // Award badge
    if (userProgress) {
      const badge = getBadgeById('schedule-creator');
      if (badge && !userProgress.badges.find(b => b.id === 'schedule-creator')) {
        const newBadges = [
          ...userProgress.badges,
          { ...badge, unlockedAt: new Date().toISOString() },
        ];
        const updated = { ...userProgress, badges: newBadges };
        saveUserProgress(currentProfile.id, updated);
        setUserProgress(updated);
      }
    }
    
    setViewMode('weekly');
  };
  
  const getWeekDates = () => {
    const dates: Date[] = [];
    const start = new Date(selectedDate);
    start.setDate(start.getDate() - start.getDay()); // Start of week (Sunday)
    
    for (let i = 0; i < 7; i++) {
      dates.push(new Date(start));
      start.setDate(start.getDate() + 1);
    }
    return dates;
  };
  
  const weekDates = getWeekDates();
  const selectedDateTasks = getTasksForDate(dailyTasks, format(selectedDate, 'yyyy-MM-dd'));
  
  if (viewMode === 'create') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50">
        <Navigation />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ScheduleForm
            classLevel={currentProfile.classLevel}
            onSubmit={handleCreateSchedule}
            onCancel={() => setViewMode('weekly')}
          />
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4 md:mb-0">
            My Study Schedule 📅
          </h1>
          
          <div className="flex gap-4">
            {!currentSchedule && (
              <button
                onClick={() => setViewMode('create')}
                className="btn-primary flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                <span>Create Schedule</span>
              </button>
            )}
            
            <div className="flex gap-2 bg-white rounded-lg p-2 shadow-md">
              <button
                onClick={() => setViewMode('weekly')}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  viewMode === 'weekly' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-blue-100'
                }`}
              >
                <Grid className="w-5 h-5 inline mr-2" />
                Week
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  viewMode === 'calendar' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-blue-100'
                }`}
              >
                <Calendar className="w-5 h-5 inline mr-2" />
                Calendar
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  viewMode === 'list' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-blue-100'
                }`}
              >
                <List className="w-5 h-5 inline mr-2" />
                List
              </button>
            </div>
          </div>
        </div>
        
        {!currentSchedule ? (
          <div className="card bg-gradient-to-r from-blue-100 to-green-100 border-blue-300 text-center py-12">
            <Mascot 
              message="Let's create a smart study plan together! 📅" 
              mood="excited"
              size="large"
            />
            <h2 className="text-3xl font-bold text-gray-800 mb-4 mt-6">
              No Schedule Yet!
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Create your first study schedule to get started! 🚀
            </p>
            <button
              onClick={() => setViewMode('create')}
              className="btn-primary"
            >
              Create Schedule
            </button>
          </div>
        ) : (
          <>
            {viewMode === 'weekly' && (
              <div className="card bg-white">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">
                    Week of {format(weekDates[0], 'MMM d')} - {format(weekDates[6], 'MMM d, yyyy')}
                  </h2>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const newDate = new Date(selectedDate);
                        newDate.setDate(newDate.getDate() - 7);
                        setSelectedDate(newDate);
                      }}
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold"
                    >
                      ← Previous
                    </button>
                    <button
                      onClick={() => setSelectedDate(new Date())}
                      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold"
                    >
                      Today
                    </button>
                    <button
                      onClick={() => {
                        const newDate = new Date(selectedDate);
                        newDate.setDate(newDate.getDate() + 7);
                        setSelectedDate(newDate);
                      }}
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-semibold"
                    >
                      Next →
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                  {weekDates.map((date, index) => {
                    const dateStr = format(date, 'yyyy-MM-dd');
                    const tasks = getTasksForDate(dailyTasks, dateStr);
                    const isToday = format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
                    
                    return (
                      <div
                        key={index}
                        className={`border-2 rounded-lg p-4 ${
                          isToday ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className={`font-bold text-lg mb-3 ${
                          isToday ? 'text-blue-600' : 'text-gray-800'
                        }`}>
                          {format(date, 'EEE')}
                        </div>
                        <div className="text-sm text-gray-600 mb-3">
                          {format(date, 'MMM d')}
                        </div>
                        <div className="space-y-2">
                          {tasks.slice(0, 3).map(task => (
                            <div
                              key={task.id}
                              className="text-xs p-2 bg-green-100 rounded border border-green-300"
                            >
                              <div className="font-semibold text-gray-800">{task.subjectName}</div>
                              <div className="text-gray-600">{task.timeAllocation} min</div>
                            </div>
                          ))}
                          {tasks.length > 3 && (
                            <div className="text-xs text-gray-600 text-center">
                              +{tasks.length - 3} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            
            {viewMode === 'calendar' && (
              <div className="card bg-white">
                <CalendarComponent
                  onChange={(value) => setSelectedDate(value as Date)}
                  value={selectedDate}
                  className="w-full"
                  tileContent={({ date }) => {
                    const dateStr = format(date, 'yyyy-MM-dd');
                    const tasks = getTasksForDate(dailyTasks, dateStr);
                    return tasks.length > 0 ? (
                      <div className="text-xs text-green-600 font-bold">
                        {tasks.length} tasks
                      </div>
                    ) : null;
                  }}
                />
                
                {selectedDateTasks.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">
                      Tasks for {format(selectedDate, 'MMMM d, yyyy')}
                    </h3>
                    <div className="space-y-3">
                      {selectedDateTasks.map(task => (
                        <div
                          key={task.id}
                          className="flex items-center justify-between p-4 bg-green-50 rounded-lg border-2 border-green-200"
                        >
                          <div>
                            <h4 className="font-bold text-gray-800">{task.subjectName}</h4>
                            <p className="text-gray-600">{task.topic}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-700">{task.timeAllocation} min</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {viewMode === 'list' && (
              <div className="card bg-white">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">All Tasks</h2>
                <div className="space-y-4">
                  {dailyTasks
                    .sort((a, b) => a.date.localeCompare(b.date))
                    .map(task => {
                      const date = parseISO(task.date);
                      return (
                        <div
                          key={task.id}
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 border-gray-200"
                        >
                          <div className="flex-1">
                            <div className="font-bold text-gray-800 text-lg">{task.subjectName}</div>
                            <div className="text-gray-600">{task.topic}</div>
                            <div className="text-sm text-gray-500">{format(date, 'MMMM d, yyyy')}</div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-700">{task.timeAllocation} min</p>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
            
            {/* Schedule Info */}
            <div className="card bg-blue-50 border-blue-200 mt-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Schedule Information</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-700">
                    <strong>Daily Study Hours:</strong> {currentSchedule.dailyStudyHours} hours
                  </p>
                  <p className="text-gray-700">
                    <strong>Start Date:</strong> {format(parseISO(currentSchedule.startDate), 'MMMM d, yyyy')}
                  </p>
                </div>
                <div>
                  <p className="text-gray-700">
                    <strong>Subjects:</strong> {currentSchedule.subjects.length}
                  </p>
                  <p className="text-gray-700">
                    <strong>Total Tasks:</strong> {dailyTasks.length}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

