import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Star, Sparkles, Flame, RefreshCw, Award, Volume2, BookOpen, ArrowRight, Quote } from 'lucide-react';
import { LESSONS } from './data/lessons';
import { UserStats, LessonNode } from './types';
import Navbar from './components/Navbar';
import ProgressTree from './components/ProgressTree';
import QuizEngine from './components/QuizEngine';
import GameOver from './components/GameOver';
import AchievementsPanel from './components/AchievementsPanel';
import LessonInfoModal from './components/LessonInfoModal';
import Leaderboard from './components/Leaderboard';
import AuthModal from './components/AuthModal';
import DailyGoalWidget from './components/DailyGoalWidget';
import SettingsModal from './components/SettingsModal';
import { Language, TRANSLATIONS, getTranslatedLessons } from './utils/translations';
import { playMilestoneSound, playButtonSound, startAmbientMusic, stopAmbientMusic } from './utils/audio';

interface UserSession {
  username: string;
  email: string;
  avatar: string;
}

const DEFAULT_STATS: UserStats = {
  streakDays: 1,
  xpPoints: 0,
  hearts: 5,
  maxHearts: 5,
  unlockedNodes: ['basics_1'], // Basics 1 starts unlocked
  completedNodes: [],
  lastActiveDate: null
};

export default function App() {
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<'white' | 'black'>('white');
  const [themeHue, setThemeHue] = useState<number>(217);
  const [selectedNode, setSelectedNode] = useState<LessonNode | null>(null);
  const [activeQuiz, setActiveQuiz] = useState<LessonNode | null>(null);
  const [isSoundEnabled, setIsSoundEnabled] = useState<boolean>(true);

  // Splash Screen and Immersion states
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [splashProgress, setSplashProgress] = useState<number>(0);
  const [splashStatusText, setSplashStatusText] = useState<string>('Preparing premium papyrus...');
  const [dustParticles, setDustParticles] = useState<{ id: number; left: number; top: number; delay: number; duration: number; size: number }[]>([]);
  const [scrollYOffset, setScrollYOffset] = useState<number>(0);

  // Handle Splash Screen progress loading sequence
  useEffect(() => {
    if (!showSplash) return;
    const interval = setInterval(() => {
      setSplashProgress((prev) => {
        const increment = Math.floor(Math.random() * 8) + 6;
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(interval);
          setSplashStatusText('Scribe Pathway Unrolled!');
          setTimeout(() => {
            setShowSplash(false);
          }, 700);
          return 100;
        }

        // Cycle through highly aesthetic historical statuses
        if (next < 25) {
          setSplashStatusText('Preparing artisan papyrus rolls...');
        } else if (next < 50) {
          setSplashStatusText('Mixing reed pen pigments & carbon ink...');
        } else if (next < 75) {
          setSplashStatusText('Polishing Thoth\'s golden tablets...');
        } else {
          setSplashStatusText('Decoding secret hieroglyphic cartouches...');
        }

        return next;
      });
    }, 110);

    return () => clearInterval(interval);
  }, [showSplash]);

  // Generate continuous layout particle properties on mount
  useEffect(() => {
    const generated = Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * -12,
      duration: 7 + Math.random() * 9,
      size: 1.5 + Math.random() * 2.5,
    }));
    setDustParticles(generated);
  }, []);

  // Listen to page scrolling for the parallax scrolling parchment effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollYOffset(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Derive localized lessons reactive to language selection
  const localizedLessons = getTranslatedLessons(LESSONS, language);

  // Instantly resolve display language for modals and quiz overlay
  const resolvedSelectedNode = selectedNode 
    ? (localizedLessons.find(l => l.id === selectedNode.id) || selectedNode) 
    : null;
  const resolvedActiveQuiz = activeQuiz 
    ? (localizedLessons.find(l => l.id === activeQuiz.id) || activeQuiz) 
    : null;
  const [completedQuizReward, setCompletedQuizReward] = useState<{
    lesson: LessonNode;
    gainedXp: number;
    unlockedNextId: string | null;
  } | null>(null);

  // Load state on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('scribe_logged_in_user');
    let activeUserObj: UserSession | null = null;
    if (savedUser) {
      try {
        activeUserObj = JSON.parse(savedUser);
        setCurrentUser(activeUserObj);
      } catch (e) {
        console.error('Error parsing logged in user:', e);
      }
    }

    const storageKey = activeUserObj ? `scribe_user_stats_${activeUserObj.email}` : 'scribe_user_stats';
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.unlockedNodes || parsed.unlockedNodes.length === 0) {
          parsed.unlockedNodes = ['basics_1'];
        }
        setStats(parsed);
      } catch (err) {
        console.error('Error parsing user stats:', err);
      }
    } else {
      setStats(DEFAULT_STATS);
    }

    const savedSound = localStorage.getItem('scribe_sound_enabled');
    if (savedSound !== null) {
      setIsSoundEnabled(savedSound === 'true');
    }

    const savedTheme = localStorage.getItem('scribe_theme');
    if (savedTheme === 'white' || savedTheme === 'black') {
      setTheme(savedTheme);
    }
    const savedHue = localStorage.getItem('scribe_theme_hue');
    if (savedHue !== null) {
      setThemeHue(Number(savedHue));
    }
    const savedLang = localStorage.getItem('scribe_language') as Language;
    if (savedLang === 'en' || savedLang === 'ar' || savedLang === 'es' || savedLang === 'fr') {
      setLanguage(savedLang);
    }
  }, []);

  // Sync theme changes with DOM root element
  useEffect(() => {
    if (theme === 'black') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Sync state helper
  const saveStats = (newStats: UserStats, activeUser: UserSession | null = currentUser) => {
    setStats(newStats);
    if (activeUser) {
      localStorage.setItem(`scribe_user_stats_${activeUser.email}`, JSON.stringify(newStats));
      // Keep general scribe_user_stats updated with latest active progress too
      localStorage.setItem('scribe_user_stats', JSON.stringify(newStats));
    } else {
      localStorage.setItem('scribe_user_stats', JSON.stringify(newStats));
    }
  };

  const handleToggleSound = () => {
    const nextState = !isSoundEnabled;
    setIsSoundEnabled(nextState);
    localStorage.setItem('scribe_sound_enabled', String(nextState));
    if (nextState) {
      startAmbientMusic();
    } else {
      stopAmbientMusic();
    }
  };

  const handleThemeHueChange = (newHue: number) => {
    setThemeHue(newHue);
    localStorage.setItem('scribe_theme_hue', String(newHue));
  };

  // Manage background ambient music activation on first user interaction or status toggle
  useEffect(() => {
    if (isSoundEnabled) {
      const handleFirstInteraction = () => {
        if (isAmbientPlayingBypassReady()) {
          startAmbientMusic();
        }
        document.removeEventListener('click', handleFirstInteraction);
        document.removeEventListener('keydown', handleFirstInteraction);
      };
      
      const isAmbientPlayingBypassReady = () => {
        return isSoundEnabled;
      };

      document.addEventListener('click', handleFirstInteraction);
      document.addEventListener('keydown', handleFirstInteraction);
      
      // Attempt immediate startup (if context has already been blessed by previous clicks)
      startAmbientMusic();

      return () => {
        document.removeEventListener('click', handleFirstInteraction);
        document.removeEventListener('keydown', handleFirstInteraction);
      };
    } else {
      stopAmbientMusic();
    }
  }, [isSoundEnabled]);

  // Heart deduction handler
  const handleDeductHeart = () => {
    const nextHearts = Math.max(0, stats.hearts - 1);
    const newStats = { ...stats, hearts: nextHearts };
    saveStats(newStats);
  };

  // Heart refill handler (Mock purchase/reward refill)
  const handleRefillHearts = () => {
    const newStats = { ...stats, hearts: stats.maxHearts };
    saveStats(newStats);
  };

  // Reset Progress Handler
  const handleResetProgress = () => {
    saveStats(DEFAULT_STATS);
    setSelectedNode(null);
    setActiveQuiz(null);
    setCompletedQuizReward(null);
  };

  // User login/registration success handler
  const handleAuthSuccess = (user: UserSession) => {
    // 1. Save logged-in credentials
    setCurrentUser(user);
    localStorage.setItem('scribe_logged_in_user', JSON.stringify(user));

    // 2. Fetch or initialize user stats
    const userStatsKey = `scribe_user_stats_${user.email}`;
    const savedUserStats = localStorage.getItem(userStatsKey);
    
    if (savedUserStats) {
      try {
        const parsed = JSON.parse(savedUserStats);
        setStats(parsed);
      } catch (err) {
        console.error('Error restoring account progress:', err);
      }
    } else {
      // Migrate existing guest stats so they don't lose progress!
      localStorage.setItem(userStatsKey, JSON.stringify(stats));
      // Save stats under the user session
      saveStats(stats, user);
    }

    // 3. UI Update Close
    setIsAuthOpen(false);
  };

  // Logout handler
  const handleLogout = () => {
    if (!currentUser) return;
    
    // Save current active credentials before exit
    localStorage.setItem(`scribe_user_stats_${currentUser.email}`, JSON.stringify(stats));
    
    // Clean session
    setCurrentUser(null);
    localStorage.removeItem('scribe_logged_in_user');

    // Rehydrate local guest stats
    const savedGuest = localStorage.getItem('scribe_user_stats');
    if (savedGuest) {
      try {
        setStats(JSON.parse(savedGuest));
      } catch (e) {
        setStats(DEFAULT_STATS);
      }
    } else {
      setStats(DEFAULT_STATS);
    }
  };

  // Complete a quiz and reward stats
  const handleQuizComplete = (gainedXp: number) => {
    if (!activeQuiz) return;

    const currentLessonId = activeQuiz.id;
    let newCompletedList = [...stats.completedNodes];
    if (!newCompletedList.includes(currentLessonId)) {
      newCompletedList.push(currentLessonId);
    }

    // Determine the next lesson node to unlock
    const currentIndex = localizedLessons.findIndex(l => l.id === currentLessonId);
    const nextLesson = localizedLessons[currentIndex + 1];
    let newUnlockedList = [...stats.unlockedNodes];
    let unlockedNextId: string | null = null;

    if (nextLesson && !newUnlockedList.includes(nextLesson.id)) {
      newUnlockedList.push(nextLesson.id);
      unlockedNextId = nextLesson.id;
    }

    // Calculate updated streak
    const todayStr = new Date().toDateString();
    let updatedStreak = stats.streakDays;
    
    if (stats.lastActiveDate !== todayStr) {
      updatedStreak = stats.streakDays + 1;
    }

    const updatedStats: UserStats = {
      ...stats,
      xpPoints: stats.xpPoints + gainedXp,
      streakDays: updatedStreak,
      completedNodes: newCompletedList,
      unlockedNodes: newUnlockedList,
      lastActiveDate: todayStr
    };

    saveStats(updatedStats);
    
    // Play celebratory fanfares
    if (isSoundEnabled) {
      playMilestoneSound();
    }

    // Trigger successful completion splash screen
    setCompletedQuizReward({
      lesson: activeQuiz,
      gainedXp,
      unlockedNextId
    });

    // Close quiz screen
    setActiveQuiz(null);
  };

  // Daily Scribing Quote
  const getDailyProverb = () => {
    const proverbs = [
      "Let thy mouth be clean, thy ears be open and thy pen ready.",
      "The pen of the scribe is silent, but its whispers echo down the millenia.",
      "Do not boast of thy knowledge, but seek counsel from the wise as from the simple.",
      "A scribe's hand carved the stories of gods, yet they began with drawing simple birds."
    ];
    const index = stats.completedNodes.length % proverbs.length;
    return proverbs[index];
  };

  const t = TRANSLATIONS[language];

  // Calculate harmonious hues dynamically to prevent clashes (e.g., green-and-red)
  const getDynamicColors = (hue: number) => {
    if (hue === 217) {
      return {
        primaryH: 217,
        accentH: 45, // Gold
      };
    }
    return {
      primaryH: hue,
      accentH: (hue + 12) % 360, // Analogous color in the same families
    };
  };

  const { primaryH, accentH } = getDynamicColors(themeHue);
  const getHue = (val: number) => (val % 360 + 360) % 360;

  return (
    <div id="scribe-root-layout" className="min-h-screen bg-[#FDFBF7] text-stone-850 flex flex-col font-sans selection:bg-[#C5A02B]/20 selection:text-[#103064]">
      
      {/* Immersive Egyptology Splash Screen overlay */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0C0B0A] text-[#FAEECE] select-none"
          >
            {/* Ambient sand particles background inside the splash screen */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              {Array.from({ length: 15 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full bg-amber-400 animate-pulse pointer-events-none"
                  style={{
                    left: `${Math.sin(i * 123) * 50 + 50}%`,
                    top: `${Math.cos(i * 456) * 50 + 50}%`,
                    width: `${2 + (i % 3)}px`,
                    height: `${2 + (i % 3)}px`,
                    animationDelay: `${(i % 5) * 0.6}s`,
                    animationDuration: `${3 + (i % 4)}s`,
                  }}
                />
              ))}
            </div>

            {/* Hieroglyphic watermarks floating around */}
            <div className="absolute top-[10%] left-[10%] text-7xl font-serif text-amber-200/5 select-none font-bold animate-pulse">𓋹</div>
            <div className="absolute bottom-[10%] right-[10%] text-7xl font-serif text-amber-200/5 select-none font-bold animate-pulse delay-500">𓆣</div>
            <div className="absolute top-[15%] right-[15%] text-6xl font-serif text-amber-200/5 select-none font-bold animate-pulse delay-1000">𓅃</div>
            <div className="absolute bottom-[15%] left-[15%] text-6xl font-serif text-amber-200/5 select-none font-bold animate-pulse delay-1500">𓏞</div>

            <div className="z-10 max-w-lg px-6 flex flex-col items-center text-center">
              {/* Spinning / Glowing gold eye of Horus logo */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.05, 1], opacity: 1 }}
                transition={{
                  scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                  opacity: { duration: 1.2 }
                }}
                className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 border-4 border-[#C5A02B] shadow-[0_0_40px_rgba(197,160,43,0.35)] flex items-center justify-center text-6xl mb-8 relative"
              >
                𓂀
                <div className="absolute inset-0 rounded-full border border-yellow-200/30 animate-ping opacity-30" />
              </motion.div>

              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-3xl md:text-4xl font-serif font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#F1C40F] via-[#E6C65F] to-[#FAEECE] uppercase"
              >
                Ancient Egyptian
              </motion.h1>
              
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-xl md:text-2xl font-serif font-medium tracking-[0.25em] text-[#C5A02B] uppercase mt-1 mb-10"
              >
                Hieroglyphs 𓏞
              </motion.h2>

              {/* Progress Bar Container */}
              <div className="w-64 h-1.5 bg-stone-800 rounded-full overflow-hidden border border-amber-500/10 mb-3 relative shadow-inner">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#8B6E35] via-[#E4C56E] to-[#F1C40F]"
                  style={{ width: `${splashProgress}%` }}
                  transition={{ ease: 'easeOut' }}
                />
              </div>

              {/* Loading Status Progress Text info */}
              <div className="text-[10px] font-mono tracking-wider uppercase text-amber-500/60 mb-8 h-4">
                {splashProgress}% • {splashStatusText}
              </div>

              {/* Skip or Enter button instantly */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(197,160,43,0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSplash(false)}
                className="px-5 py-2 rounded-full border border-[#C5A02B]/40 bg-stone-900/40 hover:bg-stone-900/80 text-xs font-serif font-bold tracking-widest text-[#FAEECE] hover:text-white transition-all cursor-pointer flex items-center gap-1.5 shadow"
              >
                <span>ENTER PATHWAY</span>
                <span className="text-[10px]">𓏏</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Theme Color Overrides */}
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --theme-hue: ${themeHue};
        }
        
        /* Dynamic Primary Overrides (.bg-[#103064], etc.) */
        .bg-\\[\\#103064\\] {
          background-color: hsl(${primaryH}, 72%, 23%) !important;
        }
        .bg-\\[\\#103064\\]\\/10 {
          background-color: hsla(${primaryH}, 72%, 23%, 0.1) !important;
        }
        .bg-\\[\\#103064\\]\\/20 {
          background-color: hsla(${primaryH}, 72%, 23%, 0.2) !important;
        }
        .bg-\\[\\#103064\\]\\/5 {
          background-color: hsla(${primaryH}, 72%, 23%, 0.05) !important;
        }
        .text-\\[\\#103064\\] {
          color: hsl(${primaryH}, 72%, 23%) !important;
        }
        .hover\\:text-\\[\\#103064\\]:hover {
          color: hsl(${primaryH}, 72%, 23%) !important;
        }
        .border-\\[\\#103064\\] {
          border-color: hsl(${primaryH}, 72%, 23%) !important;
        }
        .border-\\[\\#103064\\]\\/20 {
          border-color: hsla(${primaryH}, 72%, 23%, 0.2) !important;
        }
        .focus\\:border-\\[\\#103064\\]:focus {
          border-color: hsl(${primaryH}, 72%, 23%) !important;
        }
        .peer-focus\\:text-\\[\\#103064\\]:focus ~ .peer {
          color: hsl(${primaryH}, 72%, 23%) !important;
        }
        .from-\\[\\#103064\\] {
          --tw-gradient-from: hsl(${primaryH}, 72%, 23%) !important;
          --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, hsla(${primaryH}, 72%, 23%, 0)) !important;
        }
        .to-\\[\\#1E4D8A\\] {
          --tw-gradient-to: hsl(${getHue(primaryH - 5)}, 64%, 33%) !important;
        }
        .hover\\:from-\\[\\#1A4582\\]:hover {
          --tw-gradient-from: hsl(${getHue(primaryH - 5)}, 66%, 30%) !important;
        }
        .hover\\:to-\\[\\#225BA3\\]:hover {
          --tw-gradient-to: hsl(${getHue(primaryH + 5)}, 65%, 38%) !important;
        }
        .hover\\:bg-\\[\\#1E4D8A\\]:hover {
          background-color: hsl(${getHue(primaryH - 5)}, 64%, 33%) !important;
        }

        /* Dynamic Gold Overrides (.bg-[#C5A02B], etc.) */
        .bg-\\[\\#C5A02B\\] {
          background-color: hsl(${accentH}, 64%, 47%) !important;
        }
        .bg-\\[\\#C5A02B\\]\\/10 {
          background-color: hsla(${accentH}, 64%, 47%, 0.1) !important;
        }
        .bg-\\[\\#C5A02B\\]\\/15 {
          background-color: hsla(${accentH}, 64%, 47%, 0.15) !important;
        }
        .bg-\\[\\#C5A02B\\]\\/20 {
          background-color: hsla(${accentH}, 64%, 47%, 0.2) !important;
        }
        .bg-\\[\\#C5A02B\\]\\/30 {
          background-color: hsla(${accentH}, 64%, 47%, 0.3) !important;
        }
        .text-\\[\\#C5A02B\\] {
          color: hsl(${accentH}, 64%, 47%) !important;
        }
        .hover\\:text-\\[\\#C5A02B\\]:hover {
          color: hsl(${accentH}, 64%, 47%) !important;
        }
        .border-\\[\\#C5A02B\\] {
          border-color: hsl(${accentH}, 64%, 47%) !important;
        }
        .border-\\[\\#C5A02B\\]\\/30 {
          border-color: hsla(${accentH}, 64%, 47%, 0.3) !important;
        }
        .border-\\[\\#C5A02B\\]\\/40 {
          border-color: hsla(${accentH}, 64%, 47%, 0.4) !important;
        }
        .border-\\[\\#C5A02B\\]\\/60 {
          border-color: hsla(${accentH}, 64%, 47%, 0.6) !important;
        }
        .border-\\[\\#C5A02B\\]\\/65 {
          border-color: hsla(${accentH}, 64%, 47%, 0.65) !important;
        }
        .border-\sm {
          border-color: hsla(${accentH}, 64%, 47%, 0.8) !important;
        }
        .border-\\[\\#C5A02B\\]\\/80 {
          border-color: hsla(${accentH}, 64%, 47%, 0.8) !important;
        }

        /* Additional Dark Mode overrides */
        .dark label {
          color: hsl(${accentH}, 80%, 65%) !important;
        }
        .dark .glass-papyrus-panel {
          border-color: hsla(${accentH}, 64%, 47%, 0.45) !important;
        }
        .dark .glass-papyrus-panel::before {
          background: repeating-linear-gradient(
            90deg,
            hsla(${accentH}, 64%, 47%, 0.025) 0px,
            hsla(${accentH}, 64%, 47%, 0.025) 1px,
            transparent 1px,
            transparent 12px
          ), repeating-linear-gradient(
            0deg,
            hsla(${accentH}, 64%, 47%, 0.025) 0px,
            hsla(${accentH}, 64%, 47%, 0.025) 1px,
            transparent 1px,
            transparent 12px
          ) !important;
        }
        
        /* Progress Circle Stroke custom mapping */
        .stroke-\\[\\#103064\\] {
          stroke: hsl(${primaryH}, 72%, 23%) !important;
        }
        .dark .stroke-\\[\\#E5A93C\\] {
          stroke: hsl(${accentH}, 64%, 47%) !important;
        }
        .dark .stroke-\\[\\#E5A93C\\] {
          stroke: hsl(${accentH}, 64%, 47%) !important;
        }
      ` }} />
      {/* Dynamic Navigation Metrics Bar */}
      <Navbar
        stats={stats}
        currentUser={currentUser}
        language={language}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        onReset={handleResetProgress}
        onRefill={handleRefillHearts}
        isSoundEnabled={isSoundEnabled}
        onToggleSound={handleToggleSound}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto flex flex-col-reverse lg:flex-row gap-8 py-8 px-4 items-start">
        {/* If Active Quiz is ongoing, handle it inside an absolute/immersive view */}
        {resolvedActiveQuiz ? (
          <div className="w-full">
            <QuizEngine
              lesson={resolvedActiveQuiz}
              hearts={stats.hearts}
              onDeductHeart={handleDeductHeart}
              onComplete={handleQuizComplete}
              isSoundEnabled={isSoundEnabled}
              onQuit={() => {
                setActiveQuiz(null);
                setSelectedNode(null);
              }}
            />
          </div>
        ) : stats.hearts === 0 ? (
          <div className="w-full flex justify-center">
            <GameOver
              onRefill={handleRefillHearts}
              onGoHome={() => {
                setSelectedNode(null);
              }}
            />
          </div>
        ) : (
          /* Normal State: Progress tree path left/center, stats on right/bento secondary column */
          <>
            {/* Primary Left/Center Column containing Node Track */}
            <div id="pathway-track-column" className="flex-1 w-full glass-papyrus-panel border-2 border-[#C5A02B]/30 rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden transition-all">
              
              {/* Ornate Top Parchment Rolled Spindle Cap */}
              <div className="absolute top-0 left-0 right-0 h-3.5 bg-gradient-to-b from-[#8B6E35] via-[#E4C56E] to-[#8B6E35] shadow-md border-b border-[#5C4D20]/50 z-20 flex justify-between px-2 rounded-t-3xl pointer-events-none opacity-90">
                <div className="w-3 h-4 bg-gradient-to-r from-amber-600 via-[#FDF5E6] to-yellow-300 rounded-sm -mt-0.5 border border-amber-800" />
                <div className="w-3 h-4 bg-gradient-to-l from-amber-600 via-[#FDF5E6] to-yellow-300 rounded-sm -mt-0.5 border border-amber-800" />
              </div>

              {/* Scrolling Papyrus Fiber Parallax Layer */}
              <div 
                className="absolute inset-0 pointer-events-none transition-all duration-300 opacity-25 mix-blend-multiply dark:mix-blend-overlay dark:opacity-15"
                style={{
                  backgroundImage: `
                    repeating-linear-gradient(90deg, hsla(${accentH}, 50%, 35%, 0.12) 0px, hsla(${accentH}, 50%, 35%, 0.12) 1.5px, transparent 1.5px, transparent 24px),
                    repeating-linear-gradient(0deg, hsla(${accentH}, 50%, 35%, 0.12) 0px, hsla(${accentH}, 50%, 35%, 0.12) 1.5px, transparent 1.5px, transparent 24px)
                  `,
                  backgroundSize: '48px 48px',
                  backgroundPositionY: `${scrollYOffset * 0.14}px`,
                }}
              />

              {/* Floating mystical ambient sand sparkles */}
              {dustParticles.map((p) => (
                <motion.div
                  key={p.id}
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    left: `${p.left}%`,
                    top: `${p.top}%`,
                    width: p.size,
                    height: p.size,
                    background: `radial-gradient(circle, hsla(${accentH}, 95%, 72%, 0.85) 0%, hsla(${accentH}, 80%, 55%, 0) 80%)`,
                    filter: 'blur(0.3px)',
                    boxShadow: `0 0 5px hsla(${accentH}, 90%, 65%, 0.45)`,
                  }}
                  animate={{
                    y: [-100, -420],
                    x: [0, Math.sin(p.id) * 30, -Math.sin(p.id) * 30, 0],
                    opacity: [0, 0.75, 0.5, 0],
                  }}
                  transition={{
                    duration: p.duration,
                    repeat: Infinity,
                    delay: p.delay,
                    ease: 'easeInOut',
                  }}
                />
              ))}

              {/* Side deckled edge shading layout */}
              <div className="absolute top-0 bottom-0 left-0 w-3 bg-gradient-to-r from-stone-900/10 via-stone-800/5 to-transparent pointer-events-none z-10" />
              <div className="absolute top-0 bottom-0 right-0 w-3 bg-gradient-to-l from-stone-900/10 via-stone-800/5 to-transparent pointer-events-none z-10" />

              {/* Primary Progress Tree */}
              <ProgressTree
                lessons={localizedLessons}
                stats={stats}
                onSelectNode={(node) => {
                  setSelectedNode(node);
                }}
              />

              {/* Ornate Bottom Parchment Rolled Spindle Cap */}
              <div className="absolute bottom-0 left-0 right-0 h-3.5 bg-gradient-to-b from-[#8B6E35] via-[#E4C56E] to-[#8B6E35] shadow-md border-t border-[#5C4D20]/50 z-20 flex justify-between px-2 rounded-b-3xl pointer-events-none opacity-90">
                <div className="w-3 h-4 bg-gradient-to-r from-amber-600 via-[#FDF5E6] to-yellow-300 rounded-sm -mb-0.5 border border-amber-800" />
                <div className="w-3 h-4 bg-gradient-to-l from-amber-600 via-[#FDF5E6] to-yellow-300 rounded-sm -mb-0.5 border border-amber-800" />
              </div>

            </div>

            {/* Side Column containing Scribe Career info, Trophies, Proberb */}
            <div id="gamification-side-column" className="w-full lg:w-80 flex flex-col gap-6 sticky top-24">
              {/* Daily Wisdom scroll */}
              <div id="scribe-proverb-widget" className="p-5 rounded-3xl border-2 border-[#C5A02B]/30 glass-papyrus-panel flex flex-col relative overflow-hidden shadow-md">
                <Quote className="w-8 h-8 text-amber-200 fill-amber-100 absolute -right-1 -top-1" />
                <h4 className="text-xs uppercase font-serif font-black tracking-widest text-[#C5A02B] mb-2 flex items-center gap-1">
                  <span>𓂀 {t.proverb_title}</span>
                </h4>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed italic font-serif">
                  "{getDailyProverb()}"
                </p>
                <div className="mt-3.5 border-t border-amber-200/50 pt-2.5 flex justify-between text-[10px] text-[#103064] dark:text-[#FAEDD3] font-mono leading-none">
                  <span>{t.chisel_rating}:</span>
                  <span className="font-bold">✨ {t.excellent_status}</span>
                </div>
              </div>

              {/* Daily Goal Tracking Ring Widget */}
              <DailyGoalWidget
                stats={stats}
                currentUser={currentUser}
                isSoundEnabled={isSoundEnabled}
                language={language}
              />

              {/* Achievements Trophies */}
              <AchievementsPanel stats={stats} />

              {/* Global Leaderboard rank list widget */}
              <Leaderboard 
                stats={stats} 
                currentUserName={currentUser?.username}
                currentUserAvatar={currentUser?.avatar}
              />
            </div>
          </>
        )}
      </main>

      {/* Scriptorium Settings Overlay Panel */}
      <AnimatePresence>
        {isSettingsOpen && (
          <SettingsModal
            onClose={() => setIsSettingsOpen(false)}
            language={language}
            onLanguageChange={(lang) => {
              setLanguage(lang);
              localStorage.setItem('scribe_language', lang);
            }}
            theme={theme}
            onThemeChange={(newTheme) => {
              setTheme(newTheme);
              localStorage.setItem('scribe_theme', newTheme);
            }}
            isSoundEnabled={isSoundEnabled}
            onToggleSound={handleToggleSound}
            onReset={handleResetProgress}
            themeHue={themeHue}
            onThemeHueChange={handleThemeHueChange}
          />
        )}
      </AnimatePresence>

      {/* Auth Gateway Initiation Modal */}
      <AnimatePresence>
        {isAuthOpen && (
          <AuthModal
            onClose={() => setIsAuthOpen(false)}
            onAuthSuccess={handleAuthSuccess}
            isSoundEnabled={isSoundEnabled}
          />
        )}
      </AnimatePresence>

      {/* Modal - Flashcards lesson intro */}
      <AnimatePresence>
        {resolvedSelectedNode && !resolvedActiveQuiz && (
          <LessonInfoModal
            lesson={resolvedSelectedNode}
            onClose={() => setSelectedNode(null)}
            onStartQuiz={() => {
              setActiveQuiz(selectedNode);
              setSelectedNode(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Complete Quiz Success Modal */}
      <AnimatePresence>
        {completedQuizReward && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              layoutId={`reward-${completedQuizReward.lesson.id}`}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="bg-[#FFFDF7] border-4 border-[#C5A02B] rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl relative"
            >
              <div className="absolute right-3 top-3 text-[#C5A02B] text-2xl font-serif">
                𓋹
              </div>

              {/* Big Golden Award Icon */}
              <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-5 border-2 border-[#C5A02B]/60 animate-bounce">
                <Trophy className="w-10 h-10 text-[#C5A02B] fill-[#C5A02B]/10" />
              </div>

              <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A02B] block mb-1">
                Lesson Completed
              </span>
              <h3 className="text-2xl font-serif font-black text-[#103064]">
                Pharaonic Blessing!
              </h3>
              <p className="text-xs text-stone-500 max-w-xs mx-auto mt-2 leading-relaxed">
                You successfully survived the challenges of <strong>{completedQuizReward.lesson.title}</strong> without breaking your papyrus scroll.
              </p>

              {/* Gained scores */}
              <div className="my-6 grid grid-cols-2 gap-4">
                <div className="p-3.5 bg-indigo-50/60 rounded-2xl border border-indigo-100 flex flex-col items-center">
                  <Star className="w-5 h-5 text-[#103064] fill-[#103064]/5 mb-1 animate-pulse" />
                  <span className="text-lg font-mono font-bold text-[#103064]">
                    +{completedQuizReward.gainedXp}
                  </span>
                  <span className="text-[9px] font-mono tracking-widest text-stone-400">Total XP</span>
                </div>

                <div className="p-3.5 bg-amber-50/60 rounded-2xl border border-amber-200 flex flex-col items-center">
                  <Flame className="w-5 h-5 text-amber-500 fill-amber-100 mb-1" />
                  <span className="text-lg font-mono font-bold text-amber-700">
                    +{stats.streakDays > 1 ? 1 : 0} Day
                  </span>
                  <span className="text-[9px] font-mono tracking-widest text-stone-400">Streak Active</span>
                </div>
              </div>

              {completedQuizReward.unlockedNextId ? (
                <div className="p-3 bg-emerald-50 rounded-xl text-[11px] text-emerald-800 font-bold border border-emerald-200 mb-6 font-serif">
                  🎉 New Path Unlocked: "{localizedLessons.find(l => l.id === completedQuizReward.unlockedNextId)?.title}" module is open for exploration!
                </div>
              ) : (
                <div className="p-3 bg-purple-50 rounded-xl text-[11px] text-purple-800 font-bold border border-purple-200 mb-6 font-serif">
                  👑 Masterpiece Completed: You have conquered the pinnacle module! You are a Royal Scribe.
                </div>
              )}

              {/* Close Reward trigger Button */}
              <button
                id="claim-reward-btn"
                onClick={() => setCompletedQuizReward(null)}
                className="w-full bg-[#103064] hover:bg-[#1A3D73] text-white py-3.5 rounded-2xl text-sm font-bold shadow-md border-b-4 border-[#071937] hover:translate-y-[1px] hover:border-b-2 transition-all uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
              >
                Claim Reward <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
