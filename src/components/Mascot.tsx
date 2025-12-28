import { useEffect, useState } from 'react';

type MascotMood = 'happy' | 'excited' | 'encouraging' | 'sad' | 'dancing' | 'waving';

interface MascotProps {
  message?: string;
  mood?: MascotMood;
  showSpeechBubble?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export default function Mascot({ 
  message, 
  mood = 'happy', 
  showSpeechBubble = true,
  size = 'medium' 
}: MascotProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  
  useEffect(() => {
    if (mood === 'dancing' || mood === 'excited') {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [mood]);
  
  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24 md:w-32 md:h-32',
    large: 'w-32 h-32 md:w-48 md:h-48'
  };
  
  const animationClasses = {
    dancing: 'animate-bounce',
    excited: 'animate-pulse',
    waving: 'animate-bounce-slow',
    happy: '',
    encouraging: '',
    sad: ''
  };
  
  return (
    <div className="flex flex-col items-center justify-center">
      {/* Speech Bubble */}
      {showSpeechBubble && message && (
        <div className="mb-4 relative">
          <div className="bg-yellow-200 border-2 border-yellow-400 rounded-2xl px-4 py-2 shadow-lg">
            <p className="text-lg font-bold text-gray-800 text-center">{message}</p>
          </div>
          {/* Speech bubble tail */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
            <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-yellow-200"></div>
          </div>
        </div>
      )}
      
      {/* Zari the Zebra */}
      <div className={`${sizeClasses[size]} ${animationClasses[mood]} ${isAnimating ? 'transition-transform duration-200' : ''}`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Zebra body */}
          <ellipse cx="50" cy="60" rx="30" ry="25" fill="white" stroke="black" strokeWidth="2"/>
          
          {/* Zebra stripes on body */}
          <path d="M 35 50 L 45 55 L 40 70 L 30 65 Z" fill="black"/>
          <path d="M 50 50 L 60 55 L 55 70 L 45 65 Z" fill="black"/>
          <path d="M 65 50 L 75 55 L 70 70 L 60 65 Z" fill="black"/>
          
          {/* Zebra head */}
          <ellipse cx="50" cy="30" rx="20" ry="25" fill="white" stroke="black" strokeWidth="2"/>
          
          {/* Zebra stripes on head */}
          <path d="M 40 20 L 50 25 L 45 40 L 35 35 Z" fill="black"/>
          <path d="M 55 20 L 65 25 L 60 40 L 50 35 Z" fill="black"/>
          
          {/* Ears */}
          <ellipse cx="40" cy="20" rx="5" ry="8" fill="white" stroke="black" strokeWidth="1.5"/>
          <ellipse cx="60" cy="20" rx="5" ry="8" fill="white" stroke="black" strokeWidth="1.5"/>
          <ellipse cx="40" cy="20" rx="3" ry="5" fill="pink"/>
          <ellipse cx="60" cy="20" rx="3" ry="5" fill="pink"/>
          
          {/* Eyes */}
          {mood !== 'sad' ? (
            <>
              <circle cx="45" cy="30" r="3" fill="black"/>
              <circle cx="55" cy="30" r="3" fill="black"/>
              <circle cx="46" cy="29" r="1" fill="white"/>
              <circle cx="56" cy="29" r="1" fill="white"/>
            </>
          ) : (
            <>
              {/* Sad eyes */}
              <path d="M 42 30 Q 45 32 48 30" stroke="black" strokeWidth="2" fill="none"/>
              <path d="M 52 30 Q 55 32 58 30" stroke="black" strokeWidth="2" fill="none"/>
            </>
          )}
          
          {/* Mouth */}
          {mood === 'happy' || mood === 'excited' || mood === 'dancing' ? (
            <path d="M 45 38 Q 50 42 55 38" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round"/>
          ) : mood === 'sad' ? (
            <path d="M 45 40 Q 50 36 55 40" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round"/>
          ) : (
            <line x1="45" y1="38" x2="55" y2="38" stroke="black" strokeWidth="2" strokeLinecap="round"/>
          )}
          
          {/* Mane */}
          <path d="M 35 25 Q 32 20 35 15" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M 40 28 Q 38 22 40 17" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M 60 28 Q 62 22 60 17" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M 65 25 Q 68 20 65 15" stroke="black" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>
      </div>
      
      {/* Name tag */}
      <div className="mt-2 text-center">
        <p className="text-sm font-bold text-gray-700">Zari the Zebra 🦓</p>
      </div>
    </div>
  );
}



