import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Trophy, Target, BookOpen } from 'lucide-react';
import { useStore } from '../store/useStore';
import Navigation from '../components/Navigation';
import Mascot from '../components/Mascot';

export default function Profile() {
  const navigate = useNavigate();
  const { currentProfile, phonicsProgress, userProgress } = useStore();
  
  useEffect(() => {
    if (!currentProfile) {
      navigate('/');
    }
  }, [currentProfile, navigate]);
  
  if (!currentProfile || !phonicsProgress || !userProgress) return null;
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card bg-gradient-to-r from-blue-100 to-green-100 border-blue-300 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="bg-blue-500 rounded-full p-6">
              <User className="w-16 h-16 text-white" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {currentProfile.name}
              </h1>
              <p className="text-xl text-gray-700">
                Age {currentProfile.age} • Class {currentProfile.classLevel}
              </p>
            </div>
            <div>
              <Mascot 
                message={`Great job, ${currentProfile.name}! Keep learning! 🌟`} 
                mood="happy"
                size="medium"
              />
            </div>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-blue-50 border-blue-200 text-center">
            <Target className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <div className="text-4xl font-bold text-blue-800 mb-2">
              {userProgress.points}
            </div>
            <div className="text-lg text-gray-700">Total Points</div>
          </div>
          
          <div className="card bg-orange-50 border-orange-200 text-center">
            <Trophy className="w-12 h-12 text-orange-600 mx-auto mb-4" />
            <div className="text-4xl font-bold text-orange-800 mb-2">
              {userProgress.streakDays}
            </div>
            <div className="text-lg text-gray-700">Day Streak</div>
          </div>
          
          <div className="card bg-green-50 border-green-200 text-center">
            <BookOpen className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <div className="text-4xl font-bold text-green-800 mb-2">
              {phonicsProgress.passedUnits.length}
            </div>
            <div className="text-lg text-gray-700">Sounds Learned</div>
          </div>
        </div>
        
        {/* Badges */}
        <div className="card bg-white mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <Trophy className="w-8 h-8 text-yellow-600" />
            Your Badges
          </h2>
          {userProgress.badges.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {userProgress.badges.map(badge => (
                <div
                  key={badge.id}
                  className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl border-2 border-yellow-300 text-center"
                >
                  <div className="text-6xl mb-4">{badge.icon}</div>
                  <div className="text-2xl font-bold text-gray-800 mb-2">{badge.name}</div>
                  <div className="text-gray-600">{badge.description}</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-600 text-lg py-8">
              No badges yet. Start learning to earn your first badge! 🏆
            </p>
          )}
        </div>
        
        {/* Progress Summary */}
        <div className="card bg-white">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Progress Summary</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-lg font-semibold text-gray-700">Sounds Progress</span>
                <span className="text-lg font-bold text-blue-600">
                  {phonicsProgress.passedUnits.length} sounds learned
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${(phonicsProgress.passedUnits.length / 6) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

