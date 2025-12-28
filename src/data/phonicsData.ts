import type { PhonicsUnit } from '../types';

/**
 * IPA-based phonics data - teaching pure sounds with grapheme display
 * 
 * AUDIO FILES: Place pre-recorded MP3 files in public/recording/ folder.
 * Vite serves files from public/ at root URL (e.g., /recording/sound_ae.mp3)
 * File naming: Convert sound ID format (sound-ae) to filename (sound_ae.mp3)
 * 
 * FALLBACK: pureSoundText uses Unicode IPA characters for TTS fallback if audio fails.
 * Modern browser TTS voices (especially Google US/UK English in Chrome) 
 * pronounce Unicode IPA characters accurately as pure phonemic sounds when 
 * repeated with spaces. This is superior to using letter names (e.g., 'a' → 'ay')
 * or approximations (e.g., 'eh' → may sound wrong).
 */
/**
 * Available audio files: sound_a.mp3, sound_b.mp3, sound_c.mp3, sound_ch.mp3,
 * sound_e.mp3, sound_o.mp3, sound_oo.mp3, sound_sh.mp3
 * Only sounds with available audio files are included.
 */
export const phonicsSounds: PhonicsUnit[] = [
  {
    id: 'sound-ae',
    sound: {
      letter: '/æ/', // IPA symbol for short "a" as in apple
      graphemeDisplay: 'A a',
      pureAudioSrc: '/recording/sound_a.mp3', // Pre-recorded MP3 file
      pureSoundText: 'æ æ æ æ æ æ', // Unicode IPA for TTS fallback
      exampleWords: ['apple', 'bag'],
      description: 'This is the letter A a! It makes the short sound /æ/ as in apple!'
    },
    level: 1,
    order: 1
  },
  {
    id: 'sound-e',
    sound: {
      letter: '/ɛ/', // IPA symbol for short "e" as in egg
      graphemeDisplay: 'E e',
      pureAudioSrc: '/recording/sound_e.mp3', // Pre-recorded MP3 file
      pureSoundText: 'ɛ ɛ ɛ ɛ ɛ ɛ', // Unicode IPA for TTS fallback
      exampleWords: ['egg', 'ten', 'bread'],
      description: 'This is the letter E e! It makes the short sound /ɛ/ as in egg!'
    },
    level: 1,
    order: 2
  },
  {
    id: 'sound-ch',
    sound: {
      letter: '/tʃ/', // IPA symbol for "ch" as in cheese
      graphemeDisplay: 'ch',
      pureAudioSrc: '/recording/sound_ch.mp3', // Pre-recorded MP3 file
      pureSoundText: 'tʃ tʃ tʃ tʃ tʃ tʃ', // Unicode IPA for TTS fallback
      exampleWords: ['cheese', 'lunch'],
      description: 'These letters make the sound /tʃ/ as in cheese!'
    },
    level: 1,
    order: 3
  },
  {
    id: 'sound-sh',
    sound: {
      letter: '/ʃ/', // IPA symbol for "sh" as in shoe
      graphemeDisplay: 'sh',
      pureAudioSrc: '/recording/sound_sh.mp3', // Pre-recorded MP3 file
      pureSoundText: 'ʃ ʃ ʃ ʃ ʃ ʃ', // Unicode IPA for TTS fallback
      exampleWords: ['shoe', 'fish', 'wash'],
      description: 'These letters make the sound /ʃ/ as in shoe!'
    },
    level: 1,
    order: 4
  },
  {
    id: 'sound-b',
    sound: {
      letter: '/b/', // IPA symbol for "b" as in bag
      graphemeDisplay: 'B b',
      pureAudioSrc: '/recording/sound_b.mp3', // Pre-recorded MP3 file
      pureSoundText: 'b b b b b b', // Unicode IPA for TTS fallback
      exampleWords: ['bag', 'bat', 'bed'],
      description: 'This is the letter B b! It makes the sound /b/!'
    },
    level: 1,
    order: 5
  },
  {
    id: 'sound-c',
    sound: {
      letter: '/k/', // IPA symbol for "c" as in cat
      graphemeDisplay: 'C c',
      pureAudioSrc: '/recording/sound_c.mp3', // Pre-recorded MP3 file
      pureSoundText: 'k k k k k k', // Unicode IPA for TTS fallback
      exampleWords: ['cat', 'cap', 'cup'],
      description: 'This is the letter C c! It makes the sound /k/!'
    },
    level: 1,
    order: 6
  },
  {
    id: 'sound-o',
    sound: {
      letter: '/ɔ/', // IPA symbol for "o" as in hot
      graphemeDisplay: 'O o',
      pureAudioSrc: '/recording/sound_o.mp3', // Pre-recorded MP3 file
      pureSoundText: 'ɔ ɔ ɔ ɔ ɔ ɔ', // Unicode IPA for TTS fallback
      exampleWords: ['hot', 'dog', 'box'],
      description: 'This is the letter O o! It makes the sound /ɔ/!'
    },
    level: 1,
    order: 7
  },
  {
    id: 'sound-oo',
    sound: {
      letter: '/u/', // IPA symbol for "oo" as in moon
      graphemeDisplay: 'oo',
      pureAudioSrc: '/recording/sound_oo.mp3', // Pre-recorded MP3 file
      pureSoundText: 'u u u u u u', // Unicode IPA for TTS fallback
      exampleWords: ['moon', 'boot', 'food'],
      description: 'These letters make the sound /u/ as in moon!'
    },
    level: 1,
    order: 8
  },
];

/**
 * Map IPA symbols to pure sound pronunciations using Unicode IPA characters.
 * This map is used for direct IPA symbol lookups and ensures consistency.
 * Modern TTS voices pronounce Unicode IPA accurately when used in pureSoundText.
 */
export const ipaSoundPronunciations: Record<string, string> = {
  '/æ/': 'æ æ æ æ æ æ',
  '/ɛ/': 'ɛ ɛ ɛ ɛ ɛ ɛ',
  '/tʃ/': 'tʃ tʃ tʃ tʃ tʃ tʃ',
  '/ʃ/': 'ʃ ʃ ʃ ʃ ʃ ʃ',
  '/b/': 'b b b b b b',
  '/k/': 'k k k k k k',
  '/ɔ/': 'ɔ ɔ ɔ ɔ ɔ ɔ',
  '/u/': 'u u u u u u',
};

export const getPhonicsUnitById = (unitId: string): PhonicsUnit | undefined => {
  return phonicsSounds.find(unit => unit.id === unitId);
};

export const getAllPhonicsUnitsForLevel = (level: number): PhonicsUnit[] => {
  return phonicsSounds.filter(unit => unit.level === level);
};

// For backward compatibility
export const phonicsLevel1 = phonicsSounds;
