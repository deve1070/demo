import { useState } from 'react';
import { Volume2, Mic, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { speak, speakPureSound, listen, isSpeechRecognitionSupported } from '../../utils/speech';
import type { PhonicsSound } from '../../types';

interface SoundPracticeProps {
  sound: PhonicsSound;
  onComplete: () => void;
}

export default function SoundPractice({ sound, onComplete }: SoundPracticeProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showNext, setShowNext] = useState(false);
  
  const currentWord = sound.exampleWords[currentWordIndex];
  
  const handlePlaySound = async () => {
    try {
      // Use TTS for pure sound playback (using Unicode IPA characters)
      await speakPureSound(sound.pureSoundText);
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  };
  
  const handlePlayWord = async () => {
    try {
      // Use TTS for word pronunciation (original method)
      await speak(currentWord);
    } catch (error) {
      console.error('Error playing word:', error);
    }
  };
  
  const handleSpeak = async () => {
    if (!isSpeechRecognitionSupported()) {
      alert('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    
    setIsListening(true);
    setFeedback(null);
    
    try {
      const spokenText = await listen();
      const isCorrect = spokenText.toLowerCase() === currentWord.toLowerCase();
      
      setFeedback(isCorrect ? 'correct' : 'wrong');
      setIsListening(false);
      
      if (isCorrect) {
        setShowNext(true);
      }
    } catch (error) {
      console.error('Speech recognition error:', error);
      setIsListening(false);
      alert('Could not hear you. Please try again.');
    }
  };
  
  const handleNext = () => {
    if (currentWordIndex < sound.exampleWords.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1);
      setFeedback(null);
      setShowNext(false);
    } else {
      onComplete();
    }
  };
  
  const handleRetry = () => {
    setFeedback(null);
    setShowNext(false);
  };
  
  return (
    <div className="space-y-8">
      {/* Letter Display */}
      <div className="text-center">
        <div className="text-9xl font-bold text-blue-600 mb-6 animate-pulse-slow">
          {sound.letter.toUpperCase()}
        </div>
        <p className="text-2xl text-gray-700 mb-4">{sound.description}</p>
        <button
          onClick={handlePlaySound}
          className="btn-primary flex items-center justify-center gap-3 mx-auto"
        >
          <Volume2 className="w-6 h-6" />
          <span>Hear the sound</span>
        </button>
      </div>
      
      {/* Word Practice */}
      <div className="card bg-gradient-to-br from-green-50 to-blue-50">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Practice: {currentWord.toUpperCase()}
        </h3>
        
        <div className="flex flex-col items-center space-y-6">
          <button
            onClick={handlePlayWord}
            className="btn-secondary flex items-center gap-3"
          >
            <Volume2 className="w-6 h-6" />
            <span>Hear the word</span>
          </button>
          
          {isSpeechRecognitionSupported() ? (
            <>
              <button
                onClick={handleSpeak}
                disabled={isListening}
                className={`btn-primary flex items-center gap-3 ${
                  isListening ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <Mic className="w-6 h-6" />
                <span>{isListening ? 'Listening...' : 'Speak the word'}</span>
              </button>
              
              {feedback && (
                <div className="mt-4">
                  {feedback === 'correct' ? (
                    <div className="flex items-center gap-3 text-green-600">
                      <CheckCircle className="w-12 h-12" />
                      <span className="text-3xl font-bold">Great job! 🎉</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-4">
                      <div className="flex items-center gap-3 text-red-600">
                        <XCircle className="w-12 h-12" />
                        <span className="text-2xl font-bold">Try again!</span>
                      </div>
                      <button
                        onClick={handleRetry}
                        className="btn-primary flex items-center gap-2"
                      >
                        <RotateCcw className="w-5 h-5" />
                        <span>Retry</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
              
              {showNext && (
                <button
                  onClick={handleNext}
                  className="btn-secondary mt-4"
                >
                  {currentWordIndex < sound.exampleWords.length - 1 ? 'Next Word →' : 'Continue →'}
                </button>
              )}
            </>
          ) : (
            <div className="text-center text-gray-600 p-4 bg-yellow-100 rounded-lg">
              <p>Speech recognition is not available in this browser.</p>
              <p>Please use Chrome or Edge for the best experience.</p>
            </div>
          )}
        </div>
        
        <div className="mt-6 text-center text-gray-600">
          Word {currentWordIndex + 1} of {sound.exampleWords.length}
        </div>
      </div>
    </div>
  );
}

