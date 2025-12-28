import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { phonicsSounds } from '../data/phonicsData';
import SingleSoundLesson from '../components/phonics/SingleSoundLesson';
import Navigation from '../components/Navigation';
import Confetti from 'react-confetti';
import { getBadgeById } from '../data/badges';
import { updateStreak, checkAndAwardStreakBadges, checkAndAwardPointBadges } from '../utils/streaks';
import Mascot from '../components/Mascot';
import { CheckCircle, Lock } from 'lucide-react';

export default function Phonics() {
  const navigate = useNavigate();
  const {
    currentProfile,
    phonicsProgress,
    userProgress,
    savePhonicsProgress,
    saveUserProgress,
    setUserProgress,
  } = useStore();
  
  const [currentSoundIndex, setCurrentSoundIndex] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  
  useEffect(() => {
    if (!currentProfile) {
      navigate('/');
    }
  }, [currentProfile, navigate]);
  
  if (!currentProfile || !phonicsProgress) return null;
  
  const currentSound = phonicsSounds[currentSoundIndex];
  const totalSounds = phonicsSounds.length;
  
  const isSoundUnlocked = (index: number) => {
    if (index === 0) return true;
    const previousSound = phonicsSounds[index - 1];
    return phonicsProgress.passedUnits.includes(previousSound.id);
  };
  
  const isSoundCompleted = (soundId: string) => {
    return phonicsProgress.completedUnits.includes(soundId);
  };
  
  const handlePrevious = () => {
    if (currentSoundIndex > 0) {
      setCurrentSoundIndex(currentSoundIndex - 1);
    }
  };
  
  const handleNext = () => {
    if (currentSoundIndex < totalSounds - 1) {
      setCurrentSoundIndex(currentSoundIndex + 1);
    }
  };
  
  const handleSoundComplete = (score: number) => {
    if (!currentSound || !currentProfile) return;
    
    const passed = score >= 80;
    const updatedProgress = { ...phonicsProgress };
    
    // Mark as completed
    if (!updatedProgress.completedUnits.includes(currentSound.id)) {
      updatedProgress.completedUnits.push(currentSound.id);
    }
    
    // Mark as passed if score is 80%+
    if (passed && !updatedProgress.passedUnits.includes(currentSound.id)) {
      updatedProgress.passedUnits.push(currentSound.id);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
      
      // Update points and streak
      if (userProgress) {
        const newPoints = userProgress.points + 100;
        let updatedUserProgress = { ...userProgress, points: newPoints };
        
        // Update streak
        updatedUserProgress = updateStreak(updatedUserProgress);
        
        // Check for badges
        let newBadges = [...updatedUserProgress.badges];
        
        // First sound badge
        if (updatedProgress.completedUnits.length === 1) {
          const badge = getBadgeById('first-unit');
          if (badge && !newBadges.find(b => b.id === 'first-unit')) {
            newBadges.push({ ...badge, unlockedAt: new Date().toISOString() });
          }
        }
        
        // All sounds complete badge
        if (updatedProgress.passedUnits.length === phonicsSounds.length) {
          const badge = getBadgeById('level-1-complete');
          if (badge && !newBadges.find(b => b.id === 'level-1-complete')) {
            newBadges.push({ ...badge, unlockedAt: new Date().toISOString() });
          }
        }
        
        // Perfect score badge
        if (score === 100) {
          const badge = getBadgeById('perfect-quiz');
          if (badge && !newBadges.find(b => b.id === 'perfect-quiz')) {
            newBadges.push({ ...badge, unlockedAt: new Date().toISOString() });
          }
        }
        
        // Check streak badges
        const streakBadges = checkAndAwardStreakBadges(updatedUserProgress);
        streakBadges.forEach(badgeId => {
          const badge = getBadgeById(badgeId);
          if (badge && !newBadges.find(b => b.id === badgeId)) {
            newBadges.push({ ...badge, unlockedAt: new Date().toISOString() });
          }
        });
        
        // Check point badges
        const pointBadges = checkAndAwardPointBadges(updatedUserProgress);
        pointBadges.forEach(badgeId => {
          const badge = getBadgeById(badgeId);
          if (badge && !newBadges.find(b => b.id === badgeId)) {
            newBadges.push({ ...badge, unlockedAt: new Date().toISOString() });
          }
        });
        
        updatedUserProgress.badges = newBadges;
        saveUserProgress(currentProfile.id, updatedUserProgress);
        setUserProgress(updatedUserProgress);
      }
    }
    
    savePhonicsProgress(currentProfile.id, updatedProgress);
  };
  
  // Show sound selection if no sound is selected
  const [showSoundSelection, setShowSoundSelection] = useState(false);
  
  if (showSoundSelection || !currentSound) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50">
        <Navigation />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8 text-center">
            <Mascot 
              message="Choose a sound to learn! Start with the first one." 
              mood="happy"
              size="large"
            />
            <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4 mt-6">
              Learn Sounds with IPA 📚
            </h1>
            <p className="text-xl text-gray-600">
              Learn pure sounds using the International Phonetic Alphabet!
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {phonicsSounds.map((sound, index) => {
              const unlocked = isSoundUnlocked(index);
              const completed = isSoundCompleted(sound.id);
              
              return (
                <button
                  key={sound.id}
                  onClick={() => {
                    if (unlocked) {
                      setCurrentSoundIndex(index);
                      setShowSoundSelection(false);
                    }
                  }}
                  disabled={!unlocked}
                  className={`card transition-all duration-200 text-center ${
                    unlocked
                      ? 'hover:scale-105 cursor-pointer bg-gradient-to-br from-blue-50 to-green-50'
                      : 'opacity-50 cursor-not-allowed bg-gray-100'
                  } ${completed ? 'border-green-500 border-4' : ''}`}
                >
                  {completed && (
                    <div className="absolute top-4 right-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                  )}
                  
                  {!unlocked && (
                    <div className="absolute top-4 right-4">
                      <Lock className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                  
                  <div className="text-6xl font-bold text-blue-600 mb-2">
                    {sound.sound.graphemeDisplay}
                  </div>
                  <div className="text-xl text-gray-600 mb-2">
                    {sound.sound.letter}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Sound {index + 1}
                  </h3>
                  <p className="text-gray-600 text-sm">{sound.sound.description}</p>
                  <div className="mt-4 text-blue-600 font-semibold">
                    {unlocked ? 'Start Learning →' : 'Locked'}
                  </div>
                </button>
              );
            })}
          </div>
          
          {phonicsProgress.passedUnits.length === phonicsSounds.length && (
            <div className="card bg-gradient-to-r from-yellow-100 to-orange-100 mt-8 border-yellow-300 text-center">
              <Mascot 
                message="Congratulations! You've learned all the sounds! 🎉" 
                mood="dancing"
                size="large"
              />
              <h2 className="text-3xl font-bold text-gray-800 mb-4 mt-6">
                🎉 Amazing Work! 🎉
              </h2>
              <p className="text-xl text-center text-gray-700">
                You've completed all {totalSounds} sounds! More sounds coming soon! 🚀
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-yellow-50">
      {showConfetti && <Confetti recycle={false} numberOfPieces={300} />}
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SingleSoundLesson
          soundUnit={currentSound}
          currentIndex={currentSoundIndex}
          totalSounds={totalSounds}
          isUnlocked={isSoundUnlocked(currentSoundIndex)}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onComplete={handleSoundComplete}
          onBack={() => setShowSoundSelection(true)}
        />
      </div>
    </div>
  );
}
