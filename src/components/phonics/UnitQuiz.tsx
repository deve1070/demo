import { useState } from 'react';
import { CheckCircle, XCircle, Volume2, Mic } from 'lucide-react';
import { speak, listen, isSpeechRecognitionSupported } from '../../utils/speech';
import type { QuizQuestion } from '../../types';
import Confetti from 'react-confetti';

interface UnitQuizProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
}

export default function UnitQuiz({ questions, onComplete }: UnitQuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [answers, setAnswers] = useState<Record<number, { answer: string; isCorrect: boolean }>>({});
  const [showResult, setShowResult] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const currentQuestion = questions[currentQuestionIndex];
  const isAnswered = answers[currentQuestionIndex] !== undefined;
  
  const handlePlayWord = async () => {
    if (currentQuestion.type === 'write') {
      await speak(currentQuestion.word);
    }
  };
  
  const handleSpeak = async () => {
    if (!isSpeechRecognitionSupported()) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }
    
    setIsListening(true);
    try {
      const spokenText = await listen();
      const isCorrect = spokenText.toLowerCase().trim() === currentQuestion.word.toLowerCase();
      
      setAnswers({
        ...answers,
        [currentQuestionIndex]: { answer: spokenText, isCorrect },
      });
      setIsListening(false);
      
      if (isCorrect) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    } catch (error) {
      console.error('Speech recognition error:', error);
      setIsListening(false);
      alert('Could not hear you. Please try again.');
    }
  };
  
  const handleCheckWrite = () => {
    const isCorrect = userAnswer.trim().toLowerCase() === currentQuestion.word.toLowerCase();
    setAnswers({
      ...answers,
      [currentQuestionIndex]: { answer: userAnswer, isCorrect },
    });
    
    if (isCorrect) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };
  
  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setUserAnswer('');
    } else {
      // Calculate score
      const correctCount = Object.values(answers).filter(a => a.isCorrect).length;
      const score = (correctCount / questions.length) * 100;
      onComplete(score);
      setShowResult(true);
    }
  };
  
  if (showResult) {
    const correctCount = Object.values(answers).filter(a => a.isCorrect).length;
    const score = (correctCount / questions.length) * 100;
    const passed = score >= 80;
    
    return (
      <div className="card bg-gradient-to-br from-yellow-50 to-orange-50">
        {passed && <Confetti recycle={false} numberOfPieces={200} />}
        <div className="text-center space-y-6">
          <h2 className="text-4xl font-bold text-gray-800">Quiz Complete! 🎉</h2>
          <div className="text-6xl font-bold text-blue-600">
            {score.toFixed(0)}%
          </div>
          <p className="text-2xl text-gray-700">
            You got {correctCount} out of {questions.length} correct!
          </p>
          {passed ? (
            <div className="text-green-600 text-3xl font-bold">
              Excellent work! You passed! 🏆
            </div>
          ) : (
            <div className="text-orange-600 text-2xl">
              Good try! Keep practicing! 💪
            </div>
          )}
          <button
            onClick={() => onComplete(score)}
            className="btn-primary"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="card bg-gradient-to-br from-indigo-50 to-purple-50">
      {showConfetti && <Confetti recycle={false} numberOfPieces={50} />}
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Time! 📝</h2>
          <p className="text-xl text-gray-600">
            Question {currentQuestionIndex + 1} of {questions.length}
          </p>
        </div>
        
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800 mb-6">
            {currentQuestion.question}
          </p>
        </div>
        
        {currentQuestion.type === 'speak' ? (
          <div className="space-y-6">
            <button
              onClick={handlePlayWord}
              className="btn-secondary flex items-center gap-3 mx-auto"
            >
              <Volume2 className="w-6 h-6" />
              <span>Hear the word</span>
            </button>
            
            {isSpeechRecognitionSupported() ? (
              <>
                {!isAnswered && (
                  <button
                    onClick={handleSpeak}
                    disabled={isListening}
                    className={`btn-primary w-full flex items-center justify-center gap-3 ${
                      isListening ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <Mic className="w-6 h-6" />
                    <span>{isListening ? 'Listening...' : 'Speak the word'}</span>
                  </button>
                )}
                
                {isAnswered && (
                  <div className="space-y-4">
                    <div className={`flex items-center justify-center gap-3 text-2xl font-bold ${
                      answers[currentQuestionIndex].isCorrect ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {answers[currentQuestionIndex].isCorrect ? (
                        <>
                          <CheckCircle className="w-10 h-10" />
                          <span>Correct! 🎉</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-10 h-10" />
                          <span>Not quite. The answer is: {currentQuestion.word}</span>
                        </>
                      )}
                    </div>
                    <button
                      onClick={handleNext}
                      className="btn-secondary w-full"
                    >
                      Next Question →
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center text-gray-600 p-4 bg-yellow-100 rounded-lg">
                Speech recognition not available. Please use Chrome or Edge.
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <button
              onClick={handlePlayWord}
              className="btn-secondary flex items-center gap-3 mx-auto"
            >
              <Volume2 className="w-6 h-6" />
              <span>Hear the word</span>
            </button>
            
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !isAnswered) {
                  handleCheckWrite();
                }
              }}
              placeholder="Type the word..."
              className="w-full px-6 py-4 text-2xl text-center border-4 border-blue-300 rounded-xl focus:outline-none focus:border-blue-500 font-bold"
              disabled={isAnswered}
            />
            
            {!isAnswered && (
              <button
                onClick={handleCheckWrite}
                disabled={!userAnswer.trim()}
                className="btn-primary w-full"
              >
                Check Answer
              </button>
            )}
            
            {isAnswered && (
              <div className="space-y-4">
                <div className={`flex items-center justify-center gap-3 text-2xl font-bold ${
                  answers[currentQuestionIndex].isCorrect ? 'text-green-600' : 'text-red-600'
                }`}>
                  {answers[currentQuestionIndex].isCorrect ? (
                    <>
                      <CheckCircle className="w-10 h-10" />
                      <span>Correct! 🎉</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-10 h-10" />
                      <span>Not quite. The answer is: {currentQuestion.word}</span>
                    </>
                  )}
                </div>
                <button
                  onClick={handleNext}
                  className="btn-secondary w-full"
                >
                  Next Question →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

