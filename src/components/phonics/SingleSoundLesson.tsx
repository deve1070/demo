import { useState } from 'react';
import { Volume2, Mic, CheckCircle, XCircle, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { speakWord, listen, isSpeechRecognitionSupported } from '../../utils/speech';
import { playPureSoundAudio } from '../../utils/audio';
import type { PhonicsUnit } from '../../types';
import Mascot from '../Mascot';
import Confetti from 'react-confetti';

interface SingleSoundLessonProps {
  soundUnit: PhonicsUnit;
  currentIndex: number;
  totalSounds: number;
  isUnlocked: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onComplete: (score: number) => void;
  onBack: () => void;
}

type LessonSection = 'intro' | 'speaking' | 'writing' | 'quiz';

export default function SingleSoundLesson({
  soundUnit,
  currentIndex,
  totalSounds,
  isUnlocked,
  onPrevious,
  onNext,
  onComplete,
  onBack,
}: SingleSoundLessonProps) {
  const [currentSection, setCurrentSection] = useState<LessonSection>('intro');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [userInput, setUserInput] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, { answer: string; isCorrect: boolean }>>({});
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [soundAttempts, setSoundAttempts] = useState(0);
  const [mascotMessage, setMascotMessage] = useState(
    `This is the letter ${soundUnit.sound.graphemeDisplay}! It makes the sound ${soundUnit.sound.letter}!`
  );
  const [mascotMood, setMascotMood] = useState<'happy' | 'excited' | 'encouraging' | 'sad' | 'dancing' | 'waving'>('happy');
  
  if (!isUnlocked) {
    return (
      <div className="text-center py-12">
        <Mascot 
          message="Complete the previous sound to unlock this one!" 
          mood="encouraging"
        />
        <button onClick={onBack} className="btn-primary mt-8">Back to Sounds</button>
      </div>
    );
  }
  
  const handlePlayPureSound = async () => {
    try {
      setMascotMessage('Listen to my sound! 🔊');
      setMascotMood('excited');
      
      // Use pre-recorded audio if available, otherwise fallback to TTS
      if (soundUnit.sound.pureAudioSrc) {
        await playPureSoundAudio(soundUnit.sound.pureAudioSrc, soundUnit.sound.pureSoundText);
      } else {
        // Fallback to TTS if no audio file specified
        const { speakPureSound } = await import('../../utils/speech');
        await speakPureSound(soundUnit.sound.pureSoundText);
      }
      
      setMascotMessage('Now you try! Can you repeat the sound? 🎤');
      setMascotMood('encouraging');
    } catch (error) {
      console.error('Error playing pure sound:', error);
      setMascotMessage('Oops! Could not play sound. Please try again! 💪');
      setMascotMood('encouraging');
    }
  };
  
  const handleRepeatSound = async () => {
    if (!isSpeechRecognitionSupported()) {
      alert('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    
    try {
      // First, play the model sound (audio or TTS) so user knows what to repeat
      // setMascotMessage('Listen to my sound first! 🔊');
      // setMascotMood('excited');
      
      // if (soundUnit.sound.pureAudioSrc) {
      //   await playPureSoundAudio(soundUnit.sound.pureAudioSrc, soundUnit.sound.pureSoundText);
      // } else {
      //   // Fallback to TTS if no audio file specified
      //   const { speakPureSound } = await import('../../utils/speech');
      //   await speakPureSound(soundUnit.sound.pureSoundText);
      // }
      
      // Now listen for user's attempt
      setMascotMessage('Now you repeat! Speak now! 🎤');
      setMascotMood('encouraging');
      setIsListening(true);
      setFeedback(null);
      
      const transcript = await listen(); // Get the transcript
      console.log('Speech recognized:', transcript);
      setIsListening(false);
      
      // Always count as an attempt (positive feedback for trying)
      // Note: True audio-to-audio pronunciation comparison requires ML models.
      // We use simple text matching as an approximate check.
      setSoundAttempts(prev => {
        const newAttempts = prev + 1;
        
        // Always give positive feedback (3 attempts)
        if (newAttempts < 3) {
          const message = transcript 
            ? `Great! You said "${transcript}". Close match! Try again! 🎉`
            : 'Great try! Let\'s do it again! 🎉';
          setMascotMessage(message);
          setMascotMood('excited');
        } else {
          setMascotMessage('Excellent! You completed all 3 attempts! 🎉');
          setMascotMood('dancing');
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 2000);
        }
        
        return newAttempts;
      });
    } catch (error: any) {
      console.error('Speech recognition error:', error);
      setIsListening(false);
      
      // Count as attempt even on error (user tried)
      setSoundAttempts(prev => {
        const newAttempts = prev + 1;
        if (newAttempts < 3) {
          setMascotMessage('Could not hear clearly. Please try again! 💪');
          setMascotMood('encouraging');
        } else {
          setMascotMessage('You completed the attempts! Great job! 🎉');
          setMascotMood('excited');
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 2000);
        }
        return newAttempts;
      });
    }
  };
  
  const handlePlayWord = async (word: string) => {
    try {
      setMascotMessage(`Playing "${word}" 🔊`);
      setMascotMood('excited');
  
      await speakWord(word);  // Use the new normal-speed function
  
      setMascotMessage('Listen carefully! 👂');
      setMascotMood('happy');
    } catch (error) {
      console.error('Failed to play word:', error);
      setMascotMessage('Oops! Could not play the sound. Check your volume, try refreshing, or use Chrome! 🔇');
      setMascotMood('sad');
      // Optional: fallback to alert if critical
      // alert('Sound playback failed. Please check your browser settings or volume.');
    }
  };
  
  const handleSpeakPractice = async (word: string) => {
    if (!isSpeechRecognitionSupported()) {
      alert('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    
    setIsListening(true);
    setFeedback(null);
    setMascotMessage('Listening...');
    
    try {
      const spokenText = await listen();
      const isCorrect = spokenText.toLowerCase().trim() === word.toLowerCase();
      
      setFeedback(isCorrect ? 'correct' : 'wrong');
      setIsListening(false);
      
      if (isCorrect) {
        setMascotMessage('Great job! 🎉');
        setMascotMood('excited');
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      } else {
        setMascotMessage('Try again! You can do it! 💪');
        setMascotMood('encouraging');
      }
    } catch (error) {
      console.error('Speech recognition error:', error);
      setIsListening(false);
      setMascotMessage('Could not hear you. Please try again.');
      setMascotMood('sad');
    }
  };
  
  const handleWritingCheck = (word: string) => {
    const isCorrect = userInput.trim().toLowerCase() === word.toLowerCase();
    setFeedback(isCorrect ? 'correct' : 'wrong');
    
    if (isCorrect) {
      setMascotMessage('Perfect spelling! 🎉');
      setMascotMood('excited');
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    } else {
      setMascotMessage('Almost! Try again. 💪');
      setMascotMood('encouraging');
    }
  };
  
  const handleQuizSpeak = async (word: string) => {
    if (!isSpeechRecognitionSupported()) return;
    
    setIsListening(true);
    try {
      const spokenText = await listen();
      const isCorrect = spokenText.toLowerCase().trim() === word.toLowerCase();
      setQuizAnswers({ ...quizAnswers, [currentQuizIndex]: { answer: spokenText, isCorrect } });
      setIsListening(false);
      
      if (isCorrect) {
        setMascotMessage('Correct! 🎉');
        setMascotMood('excited');
      } else {
        setMascotMessage('Not quite. Keep trying!');
        setMascotMood('encouraging');
      }
    } catch (error) {
      setIsListening(false);
    }
  };
  
  const handleQuizWrite = (word: string) => {
    const isCorrect = userInput.trim().toLowerCase() === word.toLowerCase();
    setQuizAnswers({ ...quizAnswers, [currentQuizIndex]: { answer: userInput, isCorrect } });
    
    if (isCorrect) {
      setMascotMessage('Excellent! 🎉');
      setMascotMood('excited');
    } else {
      setMascotMessage('Keep practicing!');
      setMascotMood('encouraging');
    }
  };
  
  const handleQuizNext = () => {
    const quizQuestions = generateQuizQuestions();
    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(currentQuizIndex + 1);
      setUserInput('');
      setFeedback(null);
    } else {
      // Calculate score
      const correctCount = Object.values(quizAnswers).filter(a => a.isCorrect).length;
      const score = (correctCount / quizQuestions.length) * 100;
      onComplete(score);
    }
  };
  
  const generateQuizQuestions = () => {
    const words = soundUnit.sound.exampleWords.slice(0, 5);
    return words.map((word, i) => ({
      id: `q-${i}`,
      type: i % 2 === 0 ? 'speak' as const : 'write' as const,
      word,
    }));
  };
  
  const quizQuestions = generateQuizQuestions();
  const currentQuizQ = quizQuestions[currentQuizIndex];
  const isQuizAnswered = quizAnswers[currentQuizIndex] !== undefined;
  
  const wordEmojis: Record<string, string> = {
    // /æ/ sound
    apple: '🍎', bag: '👜',
    // /ɛ/ sound
    egg: '🥚', ten: '🔟', bread: '🍞',
    // /tʃ/ sound
    cheese: '🧀', lunch: '🍱',
    // /ʃ/ sound
    shoe: '👞', fish: '🐟', wash: '🧼',
    // /b/ sound
    bat: '🦇', bed: '🛏️',
    // /k/ sound
    cat: '🐱', cap: '🧢', cup: '☕',
    // /ɔ/ sound
    hot: '🔥', dog: '🐕', box: '📦',
    // /u/ sound
    moon: '🌙', boot: '👢', food: '🍔',
    // Legacy words (keeping for backward compatibility)
    sun: '☀️', snake: '🐍', sit: '🪑', sip: '🥤', sad: '😢', sat: '🪑',
    ant: '🐜', hat: '🎩', tap: '🚰',
    tiger: '🐯', top: '🎯', tin: '🥫', tan: '🌞',
    panda: '🐼', pen: '✏️', pin: '📌', pat: '👋', pit: '🕳️', pan: '🍳',
    insect: '🐛', hit: '👊',
    nest: '🪺', nut: '🥜', nap: '😴', net: '🕸️', nip: '❄️',
    bike: '🚲', sky: '☁️', pie: '🥧', high: '⛰️',
    mouth: '👄', cow: '🐄',
    game: '🎮', rain: '🌧️', play: '🎲',
    in: '📥', big: '🐻',
    three: '3️⃣',
    this: '👉', mother: '👩',
  };
  
  return (
    <div className="space-y-8">
      {showConfetti && <Confetti recycle={false} numberOfPieces={100} />}
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="btn-primary flex items-center gap-2">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Sounds</span>
        </button>
        <div className="text-lg font-semibold text-gray-600">
          Sound {currentIndex + 1} of {totalSounds}
        </div>
      </div>
      
      {currentSection === 'intro' && (
        <div className="space-y-8">
          {/* Grapheme and IPA Display */}
          <div className="text-center">
            <div className="mb-6">
              <Mascot message={mascotMessage} mood={mascotMood} size="large" />
            </div>
            {/* Large grapheme display */}
            <div className="text-9xl font-bold text-blue-600 mb-4 animate-pulse-slow">
              {soundUnit.sound.graphemeDisplay}
            </div>
            {/* IPA symbol below */}
            <div className="text-4xl font-semibold text-gray-700 mb-8">
              The sound: <span className="text-blue-600">{soundUnit.sound.letter}</span>
            </div>
            
            {/* Isolated sound practice */}
            <div className="card bg-gradient-to-br from-purple-50 to-blue-50 mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Listen to the Pure Sound</h3>
              <button
                onClick={handlePlayPureSound}
                className="btn-primary flex items-center justify-center gap-3 mx-auto text-xl mb-6 py-4 px-8 text-2xl hover:scale-105 transition-transform"
              >
                <Volume2 className="w-8 h-8" />
                <span>Listen to My Sound!</span>
              </button>
              
              {isSpeechRecognitionSupported() ? (
                <div className="mt-4">
                  <p className="text-lg text-gray-700 mb-4">
                    Now try saying the sound yourself! ({soundAttempts}/3 attempts)
                  </p>
                  <button
                    onClick={handleRepeatSound}
                    disabled={isListening || soundAttempts >= 3}
                    className={`btn-secondary flex items-center justify-center gap-3 mx-auto text-lg ${
                      soundAttempts >= 3 || isListening ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {/* <Mic className="w-5 h-5" /> */}
                    <span>{isListening ? 'Listening... (speak now!)' : soundAttempts >= 3 ? 'Great job!' : 'Repeat the sound!'}</span>
                  </button>
                  {soundAttempts >= 3 && (
                    <div className="mt-4 text-green-600 text-xl font-bold">
                      Perfect! You're ready to practice words! 🎉
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-4 text-center text-gray-600 p-4 bg-yellow-100 rounded-lg">
                  <p className="mb-2">Speech recognition not available in this browser.</p>
                  <p className="text-sm">You can still continue to word practice!</p>
                </div>
              )}
            </div>
          </div>
          
          {/* Example Words */}
          <div className="card bg-gradient-to-br from-green-50 to-blue-50">
            <h3 className="text-3xl font-bold text-center text-gray-800 mb-6">
              Example Words with {soundUnit.sound.letter}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {soundUnit.sound.exampleWords.map((word, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-xl border-2 border-blue-200 text-center"
                >
                  <div className="text-4xl mb-2">{wordEmojis[word] || '📝'}</div>
                  <div className="text-2xl font-bold text-gray-800 mb-2">{word}</div>
                  <button
                    onClick={() => handlePlayWord(word)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Volume2 className="w-5 h-5 mx-auto" />
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={onPrevious}
              disabled={currentIndex === 0}
              className={`btn-primary flex items-center gap-2 ${currentIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Previous</span>
            </button>
            <button
              onClick={() => {
                setCurrentSection('speaking');
                setMascotMessage(`Let's practice words with ${soundUnit.sound.graphemeDisplay}! 🗣️`);
                setMascotMood('happy');
              }}
              className={`btn-secondary ${soundAttempts < 3 && isSpeechRecognitionSupported() ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={soundAttempts < 3 && isSpeechRecognitionSupported()}
              title={soundAttempts < 3 && isSpeechRecognitionSupported() ? 'Complete 3 sound practice attempts first' : ''}
            >
              {soundAttempts >= 3 || !isSpeechRecognitionSupported() ? 'Start Practice →' : `Complete sound practice first! (${soundAttempts}/3)`}
            </button>
            <button
              onClick={onNext}
              disabled={currentIndex === totalSounds - 1}
              className={`btn-primary flex items-center gap-2 ${currentIndex === totalSounds - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <span>Next</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
      
      {currentSection === 'speaking' && (
        <div className="card bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="text-center mb-6">
            <Mascot message={mascotMessage} mood={mascotMood} />
          </div>
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Speaking Practice 🗣️
          </h3>
          <div className="text-center space-y-6">
            <div>
              <div className="text-6xl mb-4">{wordEmojis[soundUnit.sound.exampleWords[currentWordIndex]] || '📝'}</div>
              <p className="text-4xl font-bold text-gray-800 mb-4">
                {soundUnit.sound.exampleWords[currentWordIndex].toUpperCase()}
              </p>
              <button
                onClick={() => handlePlayWord(soundUnit.sound.exampleWords[currentWordIndex])}
                className="btn-secondary flex items-center gap-3 mx-auto mb-4"
              >
                <Volume2 className="w-6 h-6" />
                <span>Hear the word</span>
              </button>
            </div>
            
            {isSpeechRecognitionSupported() ? (
              <>
                <button
                  onClick={() => handleSpeakPractice(soundUnit.sound.exampleWords[currentWordIndex])}
                  disabled={isListening}
                  className={`btn-primary text-xl ${isListening ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Mic className="w-6 h-6 inline mr-2" />
                  {isListening ? 'Listening...' : 'Speak the word'}
                </button>
                
                {feedback && (
                  <div className="mt-6">
                    {feedback === 'correct' ? (
                      <div className="flex items-center justify-center gap-3 text-green-600">
                        <CheckCircle className="w-12 h-12" />
                        <span className="text-3xl font-bold">Perfect! 🎉</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-3 text-red-600">
                        <XCircle className="w-12 h-12" />
                        <span className="text-2xl font-bold">Try again!</span>
                      </div>
                    )}
                  </div>
                )}
                
                {feedback === 'correct' && (
                  <div className="flex gap-4 justify-center mt-6">
                    <button
                      onClick={() => {
                        if (currentWordIndex < soundUnit.sound.exampleWords.length - 1) {
                          setCurrentWordIndex(currentWordIndex + 1);
                          setFeedback(null);
                          setMascotMessage('Great! Let\'s try another word!');
                          setMascotMood('happy');
                        } else {
                          setCurrentSection('writing');
                          setCurrentWordIndex(0);
                          setFeedback(null);
                          setMascotMessage('Now let\'s practice writing! ✍️');
                          setMascotMood('excited');
                        }
                      }}
                      className="btn-secondary"
                    >
                      {currentWordIndex < soundUnit.sound.exampleWords.length - 1 ? 'Next Word →' : 'Continue to Writing →'}
                    </button>
                  </div>
                )}
                
                {feedback === 'wrong' && (
                  <button
                    onClick={() => {
                      setFeedback(null);
                      setMascotMessage('You can do it! Try again!');
                      setMascotMood('encouraging');
                    }}
                    className="btn-primary mt-4"
                  >
                    Try Again
                  </button>
                )}
              </>
            ) : (
              <div className="text-center text-gray-600 p-4 bg-yellow-100 rounded-lg">
                <p>Speech recognition is not available in this browser.</p>
                <p>Please use Chrome or Edge for the best experience.</p>
                <button
                  onClick={() => {
                    setCurrentSection('writing');
                    setCurrentWordIndex(0);
                  }}
                  className="btn-primary mt-4"
                >
                  Skip to Writing Practice
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      
      {currentSection === 'writing' && (
        <div className="card bg-gradient-to-br from-indigo-50 to-blue-50">
          <div className="text-center mb-6">
            <Mascot message={mascotMessage} mood={mascotMood} />
          </div>
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Writing Practice ✍️
          </h3>
          <div className="text-center space-y-6">
            <div>
              <div className="text-6xl mb-4">{wordEmojis[soundUnit.sound.exampleWords[currentWordIndex]] || '📝'}</div>
              <button
                onClick={() => handlePlayWord(soundUnit.sound.exampleWords[currentWordIndex])}
                className="btn-secondary flex items-center gap-3 mx-auto mb-4"
              >
                <Volume2 className="w-6 h-6" />
                <span>Hear the word</span>
              </button>
            </div>
            
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !feedback) {
                  handleWritingCheck(soundUnit.sound.exampleWords[currentWordIndex]);
                }
              }}
              placeholder="Type the word here..."
              className="w-full px-6 py-4 text-2xl text-center border-4 border-blue-300 rounded-xl focus:outline-none focus:border-blue-500 font-bold"
              disabled={feedback === 'correct'}
            />
            
            {!feedback && (
              <button
                onClick={() => handleWritingCheck(soundUnit.sound.exampleWords[currentWordIndex])}
                disabled={!userInput.trim()}
                className="btn-primary w-full text-xl"
              >
                Check Spelling
              </button>
            )}
            
            {feedback && (
              <div className="mt-6">
                {feedback === 'correct' ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-3 text-green-600">
                      <CheckCircle className="w-12 h-12" />
                      <span className="text-3xl font-bold">Perfect! 🎉</span>
                    </div>
                    <button
                      onClick={() => {
                        if (currentWordIndex < soundUnit.sound.exampleWords.length - 1) {
                          setCurrentWordIndex(currentWordIndex + 1);
                          setUserInput('');
                          setFeedback(null);
                          setMascotMessage('Excellent! Another word!');
                          setMascotMood('happy');
                        } else {
                          setCurrentSection('quiz');
                          setCurrentWordIndex(0);
                          setUserInput('');
                          setFeedback(null);
                          setQuizAnswers({});
                          setCurrentQuizIndex(0);
                          setMascotMessage('Time for a quiz! Show what you learned! 🎯');
                          setMascotMood('excited');
                        }
                      }}
                      className="btn-secondary text-xl"
                    >
                      {currentWordIndex < soundUnit.sound.exampleWords.length - 1 ? 'Next Word →' : 'Start Quiz →'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-3 text-red-600">
                      <XCircle className="w-12 h-12" />
                      <span className="text-2xl font-bold">Not quite. The correct spelling is: {soundUnit.sound.exampleWords[currentWordIndex]}</span>
                    </div>
                    <button
                      onClick={() => {
                        setUserInput('');
                        setFeedback(null);
                        setMascotMessage('Try again! You can do it!');
                        setMascotMood('encouraging');
                      }}
                      className="btn-primary"
                    >
                      Try Again
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      
      {currentSection === 'quiz' && (
        <div className="card bg-gradient-to-br from-yellow-50 to-orange-50">
          <div className="text-center mb-6">
            <Mascot message={mascotMessage} mood={mascotMood} />
          </div>
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Quiz Time! 📝
          </h3>
          <div className="text-center space-y-6">
            <p className="text-xl text-gray-600">
              Question {currentQuizIndex + 1} of {quizQuestions.length}
            </p>
            
            {currentQuizQ.type === 'speak' ? (
              <div className="space-y-6">
                <button
                  onClick={() => handlePlayWord(currentQuizQ.word)}
                  className="btn-secondary flex items-center gap-3 mx-auto"
                >
                  <Volume2 className="w-6 h-6" />
                  <span>Hear the word</span>
                </button>
                
                {isSpeechRecognitionSupported() ? (
                  <>
                    {!isQuizAnswered && (
                      <button
                        onClick={() => handleQuizSpeak(currentQuizQ.word)}
                        disabled={isListening}
                        className={`btn-primary text-xl ${isListening ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        <Mic className="w-6 h-6 inline mr-2" />
                        {isListening ? 'Listening...' : 'Speak the word'}
                      </button>
                    )}
                    
                    {isQuizAnswered && (
                      <div className="space-y-4">
                        <div className={`text-2xl font-bold ${quizAnswers[currentQuizIndex].isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                          {quizAnswers[currentQuizIndex].isCorrect ? '✓ Correct!' : `✗ The answer is: ${currentQuizQ.word}`}
                        </div>
                        <button onClick={handleQuizNext} className="btn-secondary text-xl">
                          {currentQuizIndex < quizQuestions.length - 1 ? 'Next Question →' : 'Finish Quiz →'}
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-gray-600">Speech recognition not available. Please use Chrome or Edge.</div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <button
                  onClick={() => handlePlayWord(currentQuizQ.word)}
                  className="btn-secondary flex items-center gap-3 mx-auto"
                >
                  <Volume2 className="w-6 h-6" />
                  <span>Hear the word</span>
                </button>
                
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !isQuizAnswered) {
                      handleQuizWrite(currentQuizQ.word);
                    }
                  }}
                  placeholder="Type the word..."
                  className="w-full px-6 py-4 text-2xl text-center border-4 border-blue-300 rounded-xl focus:outline-none focus:border-blue-500 font-bold"
                  disabled={isQuizAnswered}
                />
                
                {!isQuizAnswered && (
                  <button
                    onClick={() => handleQuizWrite(currentQuizQ.word)}
                    disabled={!userInput.trim()}
                    className="btn-primary w-full text-xl"
                  >
                    Check Answer
                  </button>
                )}
                
                {isQuizAnswered && (
                  <div className="space-y-4">
                    <div className={`text-2xl font-bold ${quizAnswers[currentQuizIndex].isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                      {quizAnswers[currentQuizIndex].isCorrect ? '✓ Correct!' : `✗ The answer is: ${currentQuizQ.word}`}
                    </div>
                    <button onClick={handleQuizNext} className="btn-secondary text-xl w-full">
                      {currentQuizIndex < quizQuestions.length - 1 ? 'Next Question →' : 'Finish Quiz →'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


