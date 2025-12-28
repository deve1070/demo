# Phonics Ethiopia 🇪🇹

A beautiful, kid-friendly educational web application designed for Ethiopian children (ages 6-12) to learn English phonics and build effective study habits. This MVP combines interactive phonics learning with intelligent study scheduling features.

## 🌟 Features

### 📚 Phonics Learning Module (IPA-based)
- **International Phonetic Alphabet (IPA) Teaching**
  - Teaches the pure sounds letters make using IPA
  - 6 sounds: /s/, /æ/, /t/, /p/, /ɪ/, /n/ (extensible to all 44 phonemes)
  - One sound per dedicated lesson page
  - **Grapheme Display**: Large letter(s) display (e.g., "S s", "A a", "ch")
  - **IPA Symbol**: Shows IPA symbol below grapheme (e.g., "The sound: /s/")
  - **Pre-recorded Pure Sound Playback**: Uses human-recorded MP3 files for accurate pronunciation (falls back to TTS if audio unavailable)
  - **TTS Fallback**: Uses Unicode IPA characters with rate=0.7, pitch=1.3 for accurate phoneme sounds when audio files are missing
  - Isolated sound practice first: Listen → Repeat (3 attempts with positive feedback)
  - Example words with emojis
  - Speaking practice using browser Speech Recognition API
  - Writing practice with spelling checks
  - Mini-quiz at end of each sound (3-5 questions)
  - Previous/Next navigation between sounds
  - Progress tracking and sequential unlocking (complete sound to unlock next)

### 📅 Smart Study Scheduler
- **Intelligent Planning Algorithm**
  - Automatically calculates daily study load based on:
    - Number of subjects and total pages
    - Days until exam dates
    - Daily available study hours
  - Proportional time allocation across subjects
  - Automatic inclusion of daily phonics practice (30 min)
  - Chunked study sessions (max 45 min per subject)
- **Multiple Views**
  - Weekly grid view showing 7-day schedule
  - Calendar view with exam dates highlighted
  - List view for all tasks
- **Daily Task Checklist**
  - Mark tasks as complete
  - Track progress on dashboard

### 🦓 Mascot: Zari the Zebra
- **Friendly mascot character** appears throughout the app
- Different moods: happy, excited, encouraging, sad, dancing, waving
- Speech bubbles with encouraging messages
- Celebrations on correct answers (dancing + confetti)
- Integrated on Dashboard, Phonics lessons, Schedule, and Profile pages

### 🎮 Gamification
- **Points System**: Earn points for completing units and tasks
- **Streak Tracking**: Daily study streaks with visual indicators
- **Badges**: Unlock badges for various achievements:
  - First Steps (complete first sound)
  - Sound Master (complete all 6 sounds)
  - On Fire (3-day streak)
  - Week Warrior (7-day streak)
  - Monthly Hero (30-day streak)
  - Perfect Score (100% on quiz)
  - Planner (create schedule)
  - Point Collector/Master (earn points)
- **Confetti Animations**: Celebrate achievements with fun animations

### 👤 User Profiles
- Simple profile creation (name, age, class level 1-8)
- Multiple profiles supported
- All data stored locally (localStorage)
- Progress saved per profile

### 🎨 Kid-Friendly Design
- Bright, colorful UI (blue, green, yellow themes)
- Large fonts and buttons for easy interaction
- Emojis throughout for fun
- Responsive design (works on mobile browsers)
- Smooth animations and transitions

## 🛠️ Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Zustand** - Lightweight state management
- **lucide-react** - Icon library
- **date-fns** - Date manipulation
- **react-calendar** - Calendar component
- **react-confetti** - Celebration animations
- **Web Speech API** - Browser speech synthesis & recognition

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Installation

1. **Clone or download this repository**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - The app will be available at `http://localhost:5173`
   - For speech recognition, use **Chrome** or **Edge** browsers (best support)

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## 📦 Deployment

### Vercel (Recommended)

1. Install Vercel CLI (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Or connect your GitHub repo to Vercel for automatic deployments.

### Netlify

1. Install Netlify CLI (if not already installed):
   ```bash
   npm i -g netlify-cli
   ```

2. Build the project:
   ```bash
   npm run build
   ```

3. Deploy:
   ```bash
   netlify deploy --prod --dir=dist
   ```

4. Or drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop).

### Other Static Hosts

Any static hosting service works:
- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront
- Azure Static Web Apps

**Note**: Since this is a client-side only app, no backend configuration is needed.

## 📱 Browser Compatibility

- **Speech Recognition**: Requires Chrome or Edge (Chrome 33+, Edge 79+)
- **Speech Synthesis**: Works in all modern browsers
- **General Features**: Works in all modern browsers (Chrome, Firefox, Safari, Edge)

## 📂 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navigation.tsx
│   ├── Welcome.tsx
│   ├── phonics/         # Phonics-specific components
│   └── schedule/        # Schedule-specific components
├── pages/              # Main page components
│   ├── Dashboard.tsx
│   ├── Phonics.tsx
│   ├── Schedule.tsx
│   └── Profile.tsx
├── store/              # Zustand state management
│   └── useStore.ts
├── types/              # TypeScript type definitions
│   └── index.ts
├── data/               # Static data
│   ├── phonicsData.ts
│   ├── badges.ts
│   └── motivationQuotes.ts
├── utils/              # Utility functions
│   ├── speech.ts       # Web Speech API helpers (TTS)
│   ├── audio.ts        # HTML5 Audio playback for pre-recorded sounds
│   ├── schedule.ts     # Schedule generation logic
│   └── streaks.ts      # Streak tracking logic
public/
└── recording/          # Pre-recorded MP3 files for pure sounds
    ├── sound_ae.mp3    # Example: /æ/ sound file
    ├── sound_ch.mp3    # Example: /tʃ/ sound file
    └── ...             # Other sound files
├── App.tsx             # Main app component with routing
├── main.tsx            # App entry point
└── index.css           # Global styles with Tailwind
```

## 🎯 Usage Guide

### Creating a Profile

1. On the welcome screen, click "Create New Profile"
2. Enter your name, age (6-12), and class level (1-8)
3. Click "Create Profile"

### Learning Sounds (IPA)

1. Go to "Learn Sounds" from the dashboard
2. Start with Sound 1 (automatically unlocked) - /s/
3. Each sound page includes:
   - Large IPA symbol display (e.g., /s/)
   - Listen to the pure sound (e.g., "ssss")
   - See example words with emojis
   - Practice speaking words
   - Practice writing words
   - Take a mini-quiz (need 80%+ to pass and unlock next sound)
4. Use Previous/Next buttons to navigate between sounds
5. Complete all 6 sounds: /s/, /æ/, /t/, /p/, /ɪ/, /n/

### Creating a Study Schedule

1. Go to "My Study Schedule"
2. Click "Create Schedule"
3. Add your subjects:
   - Subject name (e.g., Math, Science)
   - Number of topics (optional)
   - Total pages in book
   - Exam date
4. Set daily study hours (1-4 hours)
5. Choose start date
6. Click "Generate Smart Schedule"
7. View your schedule in Weekly, Calendar, or List view

### Tracking Progress

- View your progress on the dashboard:
  - Phonics level completion
  - Day streak
  - Points earned
  - Today's tasks
  - Badges unlocked

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

### Adding New Phonics Levels

1. Add units to `src/data/phonicsData.ts`
2. Update the level filtering logic in `src/pages/Phonics.tsx`

### Setting Up Pre-recorded Audio Files

For best pronunciation accuracy, use human-recorded MP3 files for pure sounds:

1. **Create the recording folder** (if it doesn't exist):
   ```bash
   mkdir -p public/recording
   ```

2. **Add MP3 files** with proper naming convention:
   - Convert sound ID format to filename: `sound-ae` → `sound_ae.mp3`
   - Examples:
     - `/æ/` sound: `sound_ae.mp3`
     - `/tʃ/` sound: `sound_ch.mp3`
     - `/θ/` sound: `sound_th_voiceless.mp3`
     - `/ð/` sound: `sound_th_voiced.mp3`

3. **File Sources**: Download from phonics education sites like:
   - [Sound City Reading](https://www.soundcityreading.net/) - Free phonics sounds
   - Other educational audio resources
   - Or record your own using IPA pronunciation guides

4. **Vite Serving**: Files in `public/recording/` are automatically served at `/recording/filename.mp3`

5. **Fallback**: If an audio file is missing, the app automatically falls back to TTS using Unicode IPA characters

6. **Update Data**: Audio paths are already configured in `src/data/phonicsData.ts` with `pureAudioSrc` field

### Customizing Badges

Edit `src/data/badges.ts` to add or modify badges.

## 📝 Notes

- All data is stored in browser localStorage (no backend required)
- Speech recognition requires microphone permissions
- Best experience on desktop/laptop (mobile works but smaller screen)
- Data persists locally - clearing browser data will reset progress
- **Audio files**: Place MP3 files in `public/recording/` for best pronunciation (see Setup section above)
- If audio files are missing, the app gracefully falls back to browser TTS

## 🎓 Educational Content

**IPA-based Phonics Teaching:**
- Teaches what sound letters represent using International Phonetic Alphabet
- Large grapheme display (letter forms: "S s", "A a", etc.) with IPA symbol below
- **Pre-recorded audio files** for accurate human pronunciation (preferred)
- **TTS fallback** using Unicode IPA characters when audio unavailable
- Current sounds: /æ/, /aɪ/, /aʊ/, /ɛ/, /eɪ/, /ɪ/, /tʃ/, /θ/, /ð/
- Each sound includes: pre-recorded MP3 (or TTS), example words, speaking practice, writing practice, and quiz

Each sound includes:
- Isolated sound practice (listen + repeat 3 times)
- 4-6 example CVC words with visual emoji representations
- Speaking and writing practice
- Mini-quiz

## 🤝 Contributing

This is an MVP/portfolio project. Feel free to fork and enhance!

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- Oxford Phonics World curriculum for phonics content inspiration
- Ethiopian education context considerations
- Web Speech API for browser-based speech features

---

**Made with ❤️ for Ethiopian children learning English**
