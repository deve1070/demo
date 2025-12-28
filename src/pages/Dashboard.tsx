import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Calendar, Trophy, Flame, Target } from 'lucide-react';
import { useStore } from '../store/useStore';
import { format } from 'date-fns';
import { getTodaysTasks } from '../utils/schedule';
import Navigation from '../components/Navigation';
import { updateStreak, checkAndAwardStreakBadges, checkAndAwardPointBadges } from '../utils/streaks';
import { getBadgeById } from '../data/badges';
import Mascot from '../components/Mascot';

export default function Dashboard() {
  const navigate = useNavigate();
  const {
    currentProfile,
    phonicsProgress,
    userProgress,
    dailyTasks,
    currentQuote,
    refreshQuote,
    updateDailyTask,
    saveUserProgress,
    setUserProgress,
  } = useStore();
  
  useEffect(() => {
    if (!currentProfile) {
      navigate('/');
    } else {
      refreshQuote();
    }
  }, [currentProfile, navigate, refreshQuote]);
  
  if (!currentProfile) return null;
  
  const todaysTasks = getTodaysTasks(dailyTasks);
  const completedTasks = todaysTasks.filter(t => t.completed).length;
  const totalTasks = todaysTasks.length;
  
  const completedSounds = phonicsProgress?.passedUnits.length || 0;
  const totalSounds = 6; // 6 IPA sounds
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Greeting */}
        <div className="mb-8 flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-2">
              Welcome back, {currentProfile.name}! 👋
            </h1>
            <p className="text-xl text-gray-600">
              {format(new Date(), 'EEEE, MMMM d, yyyy')}
            </p>
          </div>
          <div>
            <Mascot 
              message={`Hello ${currentProfile.name}! Ready to learn today? 🎉`} 
              mood="waving"
              size="medium"
            />
          </div>
        </div>
        
        {/* Motivation Quote */}
        <div className="card bg-gradient-to-r from-yellow-100 to-orange-100 mb-8 border-yellow-300">
          <p className="text-2xl text-center font-semibold text-gray-800">
            {currentQuote.text}
          </p>
        </div>
        
        {/* Progress Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-blue-50 border-blue-200">
            <div className="flex items-center justify-between mb-4">
              <BookOpen className="w-12 h-12 text-blue-600" />
              <span className="text-4xl font-bold text-blue-800">
                {completedSounds}/{totalSounds}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Sounds Learned</h3>
            <div className="w-full bg-blue-200 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-500"
                style={{ width: `${(completedSounds / totalSounds) * 100}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {completedSounds} of {totalSounds} sounds completed
            </p>
          </div>
          
          <div className="card bg-orange-50 border-orange-200">
            <div className="flex items-center justify-between mb-4">
              <Flame className="w-12 h-12 text-orange-600" />
              <span className="text-4xl font-bold text-orange-800">
                {userProgress?.streakDays || 0}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Day Streak</h3>
            <p className="text-lg text-gray-600">
              {userProgress?.streakDays === 0
                ? 'Start your streak today! 🔥'
                : `Keep it going! 🔥🔥🔥`}
            </p>
          </div>
          
          <div className="card bg-green-50 border-green-200">
            <div className="flex items-center justify-between mb-4">
              <Target className="w-12 h-12 text-green-600" />
              <span className="text-4xl font-bold text-green-800">
                {userProgress?.points || 0}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Points</h3>
            <p className="text-lg text-gray-600">Keep earning points! ⭐</p>
          </div>
        </div>
        
        {/* Main Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <button
            onClick={() => navigate('/phonics')}
            className="card bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white transform transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <BookOpen className="w-16 h-16 mb-4" />
            <h2 className="text-3xl font-bold mb-2">Learn Sounds</h2>
            <p className="text-xl opacity-90">
              Practice IPA sounds and words! 📚
            </p>
          </button>
          
          <button
            onClick={() => navigate('/schedule')}
            className="card bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white transform transition-all duration-200 hover:scale-105 cursor-pointer"
          >
            <Calendar className="w-16 h-16 mb-4" />
            <h2 className="text-3xl font-bold mb-2">My Study Schedule</h2>
            <p className="text-xl opacity-90">
              Plan your studies! 📅
            </p>
          </button>
        </div>
        
        {/* Today's Tasks */}
        {totalTasks > 0 && (
          <div className="card bg-white">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <Calendar className="w-8 h-8 text-blue-600" />
                Today's Tasks
              </h2>
              <span className="text-2xl font-bold text-blue-600">
                {completedTasks}/{totalTasks}
              </span>
            </div>
            
            <div className="space-y-3">
              {todaysTasks.map(task => (
                <div
                  key={task.id}
                  className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                    task.completed
                      ? 'bg-green-50 border-green-300'
                      : 'bg-gray-50 border-gray-300'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={(e) => {
                          updateDailyTask(task.id, e.target.checked);
                          // Update streak when task is completed
                          if (e.target.checked && userProgress && currentProfile) {
                            const updatedProgress = updateStreak(userProgress);
                            const streakBadges = checkAndAwardStreakBadges(updatedProgress);
                            const pointBadges = checkAndAwardPointBadges(updatedProgress);
                            
                            let newBadges = [...updatedProgress.badges];
                            streakBadges.forEach(badgeId => {
                              const badge = getBadgeById(badgeId);
                              if (badge && !newBadges.find(b => b.id === badgeId)) {
                                newBadges.push({ ...badge, unlockedAt: new Date().toISOString() });
                              }
                            });
                            pointBadges.forEach(badgeId => {
                              const badge = getBadgeById(badgeId);
                              if (badge && !newBadges.find(b => b.id === badgeId)) {
                                newBadges.push({ ...badge, unlockedAt: new Date().toISOString() });
                              }
                            });
                            
                            const finalProgress = { ...updatedProgress, badges: newBadges };
                            saveUserProgress(currentProfile.id, finalProgress);
                            setUserProgress(finalProgress);
                          }
                        }}
                        className="w-6 h-6 cursor-pointer"
                      />
                      <div>
                        <h3 className={`text-xl font-bold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                          {task.subjectName}
                        </h3>
                        <p className="text-gray-600">{task.topic}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-700">
                      {task.timeAllocation} min
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Badges */}
        {userProgress && userProgress.badges.length > 0 && (
          <div className="card bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 mt-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-600" />
              Your Badges
            </h2>
            <div className="flex flex-wrap gap-4">
              {userProgress.badges.map(badge => (
                <div
                  key={badge.id}
                  className="bg-white p-4 rounded-xl shadow-md border-2 border-yellow-300"
                >
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <div className="font-bold text-gray-800">{badge.name}</div>
                  <div className="text-sm text-gray-600">{badge.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

