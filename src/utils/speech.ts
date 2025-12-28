// Web Speech API utilities

export const speak = (text: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!('speechSynthesis' in window)) {
      reject(new Error('Speech synthesis not supported'));
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.7; // Slower for kids
    utterance.pitch = 1.3; // Slightly higher pitch
    utterance.volume = 1;

    utterance.onend = () => resolve();
    utterance.onerror = (error) => reject(error);

    window.speechSynthesis.speak(utterance);
  });
};
/**
 * Speak a full word naturally (normal speed/pitch) - dedicated for example words.
 * Separate from pure sounds to avoid slow/un natural pronunciation.
 */
export const speakWord = (text: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!('speechSynthesis' in window)) {
      reject(new Error('Speech synthesis not supported'));
      return;
    }

    // Cancel any ongoing speech to avoid queue/overlaps
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 1;    // Normal speed for full words
    utterance.pitch = 1;   // Normal pitch
    utterance.volume = 1;

    utterance.onend = () => resolve();
    utterance.onerror = (event) => {
      console.error('Word speech error:', event.error);
      reject(new Error(event.error || 'Speech failed'));
    };

    window.speechSynthesis.speak(utterance);
  });
};

/**
 * Speak a pure IPA sound using optimized text and settings.
 * 
 * Uses Unicode IPA characters in pureSoundText for accurate pronunciation.
 * Modern browser TTS voices (especially Google US/UK English) pronounce Unicode 
 * IPA characters accurately as pure phonemic sounds when repeated with spaces.
 * 
 * Optimized settings:
 * - rate: 0.7 (slower for clearer pure sounds)
 * - pitch: 1.3 (higher, child-like and engaging)
 * 
 * For best results, users should select a Google English voice in browser settings.
 */
export const speakPureSound = (pureSoundText: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!('speechSynthesis' in window)) {
      reject(new Error('Speech synthesis not supported'));
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(pureSoundText);
    utterance.lang = 'en-US';
    // Optimized settings for pure sound playback
    utterance.rate = 0.7; // Slower for clear pure sound
    utterance.pitch = 1.3; // Higher, more child-like and engaging
    utterance.volume = 1;

    let resolved = false;

    utterance.onend = () => {
      if (!resolved) {
        resolved = true;
        resolve();
      }
    };

    utterance.onerror = (error) => {
      console.error('Speech synthesis error:', error);
      if (!resolved) {
        resolved = true;
        reject(error);
      }
    };

    // Add a timeout to resolve if speech doesn't start
    const timeout = setTimeout(() => {
      if (!resolved) {
        resolved = true;
        // Try to speak anyway - sometimes it works even after timeout
        try {
          window.speechSynthesis.speak(utterance);
        } catch (e) {
          reject(new Error('Speech synthesis failed to start'));
        }
      }
    }, 100);

    try {
      window.speechSynthesis.speak(utterance);
      clearTimeout(timeout);
      console.log('Playing pure sound:', pureSoundText);
    } catch (error) {
      clearTimeout(timeout);
      if (!resolved) {
        resolved = true;
        reject(error);
      }
    }
  });
};

/**
 * Speak a pure IPA sound by symbol (backward compatibility).
 * Maps IPA symbols to Unicode IPA character sequences for accurate pronunciation.
 * Uses Unicode IPA characters repeated with spaces for pure sound effect.
 */
export const speakIPASound = (sound: string): Promise<void> => {
  // Map IPA symbols to Unicode IPA character pronunciations
  const soundMap: Record<string, string> = {
    '/æ/': 'æ æ æ æ æ æ',
    '/aɪ/': 'aɪ aɪ aɪ aɪ aɪ aɪ',
    '/aʊ/': 'aʊ aʊ aʊ aʊ aʊ aʊ',
    '/ɛ/': 'ɛ ɛ ɛ ɛ ɛ ɛ',
    '/eɪ/': 'eɪ eɪ eɪ eɪ eɪ eɪ',
    '/ɪ/': 'ɪ ɪ ɪ ɪ ɪ ɪ',
    '/tʃ/': 'tʃ tʃ tʃ tʃ tʃ tʃ',
    '/θ/': 'θ θ θ θ θ θ',
    '/ð/': 'ð ð ð ð ð ð',
  };
  
  const pronunciation = soundMap[sound] || sound;
  return speakPureSound(pronunciation);
};

export const stopSpeaking = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};

export const listen = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Check if browser supports Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      reject(new Error('Speech recognition not supported in this browser. Please use Chrome or Edge.'));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    let hasResult = false;
    let hasError = false;

    recognition.onresult = (event: any) => {
      if (!hasResult && !hasError) {
        hasResult = true;
        const transcript = event.results[0][0].transcript.trim().toLowerCase();
        console.log('Speech recognition result:', transcript);
        resolve(transcript);
      }
    };

    recognition.onerror = (event: any) => {
      if (!hasResult && !hasError) {
        hasError = true;
        console.error('Speech recognition error event:', event.error);
        // For "no-speech" error, still resolve with empty string so it counts as attempt
        if (event.error === 'no-speech') {
          resolve('');
        } else {
          reject(new Error(event.error || 'Speech recognition error'));
        }
      }
    };

    recognition.onend = () => {
      // If recognition ended without result or error, it might be a timeout/no-speech
      if (!hasResult && !hasError) {
        console.log('Speech recognition ended without result or error');
        hasError = true;
        // Treat as no-speech - resolve with empty string
        resolve('');
      }
    };

    try {
      recognition.start();
      console.log('Speech recognition started');
    } catch (error) {
      reject(new Error('Failed to start speech recognition'));
    }
  });
};

export const isSpeechRecognitionSupported = (): boolean => {
  return !!(window as any).SpeechRecognition || !!(window as any).webkitSpeechRecognition;
};

export const isSpeechSynthesisSupported = (): boolean => {
  return 'speechSynthesis' in window;
};

