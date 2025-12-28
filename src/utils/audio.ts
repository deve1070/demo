/**
 * Audio utilities for playing pre-recorded phonics sounds
 * 
 * Place pre-recorded MP3 files in public/recording/ folder.
 * Vite serves files from public/ at the root URL (e.g., public/recording/sound_ae.mp3 → /recording/sound_ae.mp3)
 * 
 * File naming convention: Convert sound ID format (sound-ae) to filename (sound_ae.mp3)
 * Example: sound-ae → /recording/sound_ae.mp3
 */

import { speakPureSound } from './speech';

/**
 * Maps phonics sound ID to MP3 filename path
 * Converts: sound-ae → /recording/sound_ae.mp3
 */
export const getSoundAudioPath = (soundId: string): string => {
  // Convert sound-ae to sound_ae, sound-ch to sound_ch, etc.
  const filename = soundId.replace(/-/g, '_');
  return `/recording/${filename}.mp3`;
};

/**
 * Play pre-recorded audio file with fallback to TTS
 * 
 * @param audioSrc - Path to MP3 file (e.g., "/recording/sound_ae.mp3")
 * @param fallbackText - Text for TTS fallback if audio fails (e.g., "æ æ æ æ æ æ")
 * @returns Promise that resolves when playback completes or fails
 */
export const playPureSoundAudio = (
  audioSrc: string,
  fallbackText: string
): Promise<void> => {
  return new Promise((resolve, reject) => {
    // Try to play audio file
    const audio = new Audio(audioSrc);
    audio.preload = 'auto';
    audio.volume = 1.0;
    
    let resolved = false;
    let timeoutId: NodeJS.Timeout | null = null;
    
    const cleanup = () => {
      audio.removeEventListener('ended', handleEnd);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('canplaythrough', handleCanPlay);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
    
    const handleEnd = () => {
      if (!resolved) {
        resolved = true;
        cleanup();
        resolve();
      }
    };
    
    const handleError = (error: Event) => {
      if (resolved) return;
      console.warn(`Audio file failed to load: ${audioSrc}`, error);
      cleanup();
      
      // Fallback to TTS
      resolved = true;
      console.log('Falling back to TTS for:', fallbackText);
      speakPureSound(fallbackText)
        .then(() => resolve())
        .catch((ttsError) => {
          console.error('TTS fallback also failed:', ttsError);
          reject(new Error('Both audio and TTS playback failed'));
        });
    };
    
    const handleCanPlay = () => {
      if (resolved) return;
      audio.play().catch((playError) => {
        console.error('Audio play() failed:', playError);
        handleError(playError as any);
      });
    };
    
    audio.addEventListener('ended', handleEnd);
    audio.addEventListener('error', handleError);
    audio.addEventListener('canplaythrough', handleCanPlay);
    
    // Start loading
    audio.load();
    
    // If audio is already ready, try playing immediately
    if (audio.readyState >= 2) { // HAVE_CURRENT_DATA or higher
      handleCanPlay();
    }
    
    // Timeout fallback (in case audio never loads but doesn't error)
    timeoutId = setTimeout(() => {
      if (!resolved && audio.readyState < 2) {
        handleError(new Event('timeout'));
      }
    }, 3000);
  });
};

