import type { MotivationQuote } from '../types';

export const motivationQuotes: MotivationQuote[] = [
  { text: "You're doing amazing! Keep up the great work! 🌟" },
  { text: "Every word you learn makes you smarter! 🧠✨" },
  { text: "Practice makes perfect! You're getting better every day! 📚" },
  { text: "Learning is an adventure! Enjoy the journey! 🚀" },
  { text: "You're a phonics superstar! ⭐" },
  { text: "Believe in yourself! You can do it! 💪" },
  { text: "Every mistake is a chance to learn! Keep trying! 💡" },
  { text: "You're making your brain stronger with every lesson! 🦾" },
  { text: "Reading opens doors to amazing worlds! 🌍📖" },
  { text: "You're building your future, one sound at a time! 🏗️" },
];

export const getRandomQuote = (): MotivationQuote => {
  const randomIndex = Math.floor(Math.random() * motivationQuotes.length);
  return motivationQuotes[randomIndex];
};

