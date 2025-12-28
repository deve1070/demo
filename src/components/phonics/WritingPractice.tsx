import { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Volume2 } from 'lucide-react';
import { speak } from '../../utils/speech';

interface WritingPracticeProps {
  words: string[];
  onComplete: () => void;
}

export default function WritingPractice({ words, onComplete }: WritingPracticeProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showNext, setShowNext] = useState(false);
  
  const currentWord = words[currentWordIndex];
  
  const handlePlayWord = async () => {
    await speak(currentWord);
  };
  
  const handleCheck = () => {
    const isCorrect = userInput.trim().toLowerCase() === currentWord.toLowerCase();
    setFeedback(isCorrect ? 'correct' : 'wrong');
    
    if (isCorrect) {
      setShowNext(true);
    }
  };
  
  const handleNext = () => {
    if (currentWordIndex < words.length - 1) {
      setCurrentWordIndex(currentWordIndex + 1);
      setUserInput('');
      setFeedback(null);
      setShowNext(false);
    } else {
      onComplete();
    }
  };
  
  const handleRetry = () => {
    setUserInput('');
    setFeedback(null);
    setShowNext(false);
  };
  
  return (
    <div className="card bg-gradient-to-br from-purple-50 to-pink-50">
      <h3 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Writing Practice ✍️
      </h3>
      
      <div className="space-y-6">
        <div className="text-center">
          <p className="text-xl text-gray-700 mb-4">Listen and type the word:</p>
          <button
            onClick={handlePlayWord}
            className="btn-primary flex items-center gap-3 mx-auto"
          >
            <Volume2 className="w-6 h-6" />
            <span>Play word</span>
          </button>
        </div>
        
        <div>
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !showNext) {
                handleCheck();
              }
            }}
            placeholder="Type the word here..."
            className="w-full px-6 py-4 text-2xl text-center border-4 border-blue-300 rounded-xl focus:outline-none focus:border-blue-500 font-bold"
            disabled={showNext}
          />
        </div>
        
        {!showNext && (
          <button
            onClick={handleCheck}
            disabled={!userInput.trim()}
            className="btn-primary w-full"
          >
            Check Answer
          </button>
        )}
        
        {feedback && (
          <div className="mt-4">
            {feedback === 'correct' ? (
              <div className="flex items-center justify-center gap-3 text-green-600">
                <CheckCircle className="w-12 h-12" />
                <span className="text-3xl font-bold">Perfect! 🎉</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-3 text-red-600">
                  <XCircle className="w-12 h-12" />
                  <span className="text-2xl font-bold">Not quite. Try again!</span>
                </div>
                <div className="text-center">
                  <p className="text-lg text-gray-700 mb-2">The correct word is:</p>
                  <p className="text-3xl font-bold text-blue-600">{currentWord.toUpperCase()}</p>
                </div>
                <button
                  onClick={handleRetry}
                  className="btn-primary flex items-center gap-2"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Try Again</span>
                </button>
              </div>
            )}
          </div>
        )}
        
        {showNext && (
          <button
            onClick={handleNext}
            className="btn-secondary w-full"
          >
            {currentWordIndex < words.length - 1 ? 'Next Word →' : 'Continue →'}
          </button>
        )}
        
        <div className="text-center text-gray-600">
          Word {currentWordIndex + 1} of {words.length}
        </div>
      </div>
    </div>
  );
}



