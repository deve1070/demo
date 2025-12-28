import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, UserPlus, LogIn } from 'lucide-react';
import { useStore } from '../store/useStore';
import type { Profile } from '../types';
import Mascot from './Mascot';

export default function Welcome() {
  const navigate = useNavigate();
  const { profiles, loadProfiles, setCurrentProfile } = useStore();
  const [showCreate, setShowCreate] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  
  useEffect(() => {
    loadProfiles();
  }, [loadProfiles]);
  
  const handleCreateProfile = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const age = parseInt(formData.get('age') as string);
    const classLevel = parseInt(formData.get('classLevel') as string);
    
    const newProfile: Profile = {
      id: `profile-${Date.now()}`,
      name,
      age,
      classLevel,
      createdAt: new Date().toISOString(),
    };
    
    const { addProfile } = useStore.getState();
    addProfile(newProfile);
    navigate('/dashboard');
  };
  
  const handleLogin = (profileId: string) => {
    const profile = profiles.find(p => p.id === profileId);
    if (profile) {
      setCurrentProfile(profile);
      navigate('/dashboard');
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-100 via-green-100 to-yellow-100">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mb-6">
            <Mascot 
              message="Welcome to Phonics Ethiopia! I'm Zari, let's learn together! 🎓" 
              mood="waving"
              size="large"
            />
          </div>
          <div className="inline-block mb-4">
            <BookOpen className="w-20 h-20 text-blue-600 animate-bounce" />
          </div>
          <h1 className="text-5xl font-bold text-blue-800 mb-2">
            Phonics Ethiopia 🇪🇹
          </h1>
          <p className="text-2xl text-gray-700">
            Learn English Sounds & Build Study Habits!
          </p>
        </div>
        
        {/* Main Content */}
        <div className="card bg-white/90 backdrop-blur-sm">
          {!showCreate && !showLogin && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
                Welcome! 👋
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <button
                  onClick={() => setShowCreate(true)}
                  className="btn-primary flex flex-col items-center justify-center p-8 space-y-4"
                >
                  <UserPlus className="w-16 h-16" />
                  <span className="text-2xl">Create New Profile</span>
                </button>
                
                {profiles.length > 0 && (
                  <button
                    onClick={() => setShowLogin(true)}
                    className="btn-secondary flex flex-col items-center justify-center p-8 space-y-4"
                  >
                    <LogIn className="w-16 h-16" />
                    <span className="text-2xl">Login</span>
                  </button>
                )}
              </div>
              
              {profiles.length === 0 && (
                <p className="text-center text-gray-600 text-lg mt-8">
                  Get started by creating your profile! 🚀
                </p>
              )}
            </div>
          )}
          
          {/* Create Profile Form */}
          {showCreate && (
            <div>
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                Create Your Profile 🎯
              </h2>
              <form onSubmit={handleCreateProfile} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-xl font-semibold text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 text-lg border-2 border-blue-300 rounded-xl focus:outline-none focus:border-blue-500"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="age" className="block text-xl font-semibold text-gray-700 mb-2">
                    Your Age
                  </label>
                  <input
                    type="number"
                    id="age"
                    name="age"
                    required
                    min="6"
                    max="12"
                    className="w-full px-4 py-3 text-lg border-2 border-blue-300 rounded-xl focus:outline-none focus:border-blue-500"
                    placeholder="Enter your age (6-12)"
                  />
                </div>
                
                <div>
                  <label htmlFor="classLevel" className="block text-xl font-semibold text-gray-700 mb-2">
                    Class Level
                  </label>
                  <select
                    id="classLevel"
                    name="classLevel"
                    required
                    className="w-full px-4 py-3 text-lg border-2 border-blue-300 rounded-xl focus:outline-none focus:border-blue-500"
                  >
                    <option value="">Select your class</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(level => (
                      <option key={level} value={level}>
                        Class {level}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowCreate(false)}
                    className="flex-1 px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold rounded-xl"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-primary"
                  >
                    Create Profile 🎉
                  </button>
                </div>
              </form>
            </div>
          )}
          
          {/* Login Form */}
          {showLogin && (
            <div>
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
                Choose Your Profile 👤
              </h2>
              <div className="space-y-4">
                {profiles.map(profile => (
                  <button
                    key={profile.id}
                    onClick={() => handleLogin(profile.id)}
                    className="w-full btn-primary text-left p-6 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-2xl font-bold">{profile.name}</div>
                      <div className="text-lg opacity-90">
                        Age {profile.age} • Class {profile.classLevel}
                      </div>
                    </div>
                    <LogIn className="w-8 h-8" />
                  </button>
                ))}
                <button
                  onClick={() => setShowLogin(false)}
                  className="w-full px-6 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold rounded-xl"
                >
                  Back
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

