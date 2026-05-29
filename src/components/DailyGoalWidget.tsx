import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Sparkles, Check, Edit2, ChevronRight } from 'lucide-react';
import { UserStats } from '../types';
import { playButtonSound, playSuccessSound } from '../utils/audio';
import { Language, TRANSLATIONS } from '../utils/translations';

interface DailyGoalWidgetProps {
  stats: UserStats;
  currentUser: { email: string; username: string } | null;
  isSoundEnabled: boolean;
  language: Language;
}

export default function DailyGoalWidget({ stats, currentUser, isSoundEnabled, language }: DailyGoalWidgetProps) {
  const t = TRANSLATIONS[language];
  const userKey = currentUser ? currentUser.email : 'guest';
  
  // States
  const [dailyGoal, setDailyGoal] = useState<number>(50); // Default to 50 XP
  const [xpEarnedToday, setXpEarnedToday] = useState<number>(0);
  const [isEditingGoal, setIsEditingGoal] = useState<boolean>(false);
  const [customGoalInput, setCustomGoalInput] = useState<string>('');
  
  // Track previous total XP to detect additions reactively
  const lastXpRef = useRef<number>(stats.xpPoints);

  // Sync / Reset on date change and mount
  useEffect(() => {
    const todayStr = new Date().toDateString();
    
    // 1. Load Daily Goal
    const savedGoal = localStorage.getItem(`scribe_daily_goal_${userKey}`);
    if (savedGoal) {
      setDailyGoal(Number(savedGoal));
    } else {
      setDailyGoal(50); // Default fallback
    }

    // 2. Load XP earned today
    const savedXpStr = localStorage.getItem(`scribe_daily_xp_earned_${userKey}`);
    const savedXpDate = localStorage.getItem(`scribe_daily_xp_date_${userKey}`);

    if (savedXpDate === todayStr && savedXpStr) {
      setXpEarnedToday(Number(savedXpStr));
    } else {
      // New day or first load: clear XP earned today
      setXpEarnedToday(0);
      localStorage.setItem(`scribe_daily_xp_earned_${userKey}`, '0');
      localStorage.setItem(`scribe_daily_xp_date_${userKey}`, todayStr);
    }

    // Update ref to current exact xp
    lastXpRef.current = stats.xpPoints;
  }, [userKey]);

  // Reactive listener for incoming XP points
  useEffect(() => {
    const todayStr = new Date().toDateString();
    const prevXp = lastXpRef.current;
    
    if (stats.xpPoints > prevXp) {
      const addedXp = stats.xpPoints - prevXp;
      setXpEarnedToday(prev => {
        const nextXp = prev + addedXp;
        localStorage.setItem(`scribe_daily_xp_earned_${userKey}`, String(nextXp));
        localStorage.setItem(`scribe_daily_xp_date_${userKey}`, todayStr);
        
        // Check if goal just reached!
        if (prev < dailyGoal && nextXp >= dailyGoal) {
          if (isSoundEnabled) playSuccessSound();
        }
        return nextXp;
      });
    } else if (stats.xpPoints < prevXp) {
      // Handles reset
      setXpEarnedToday(0);
      localStorage.setItem(`scribe_daily_xp_earned_${userKey}`, '0');
    }
    
    lastXpRef.current = stats.xpPoints;
  }, [stats.xpPoints, dailyGoal, userKey]);

  // Change / Apply new goal
  const handleSelectGoal = (goal: number) => {
    if (isSoundEnabled) playButtonSound();
    setDailyGoal(goal);
    localStorage.setItem(`scribe_daily_goal_${userKey}`, String(goal));
    setIsEditingGoal(false);
  };

  const handleCustomGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(customGoalInput, 10);
    if (!isNaN(parsed) && parsed > 0) {
      handleSelectGoal(parsed);
    }
  };

  // Helper strings picker
  const getDailyInstructionText = () => {
    const xpNeeded = Math.max(0, dailyGoal - xpEarnedToday);
    if (language === 'ar') {
      return <>اكسب <strong>{xpNeeded} {t.xp}</strong> اليوم لتأدية فروض الكتابة والتدوين.</>;
    }
    if (language === 'es') {
      return <>Gana <strong>{xpNeeded} {t.xp}</strong> hoy para cumplir tus obligaciones de escriba.</>;
    }
    if (language === 'fr') {
      return <>Gagnez <strong>{xpNeeded} {t.xp}</strong> aujourd'hui pour honorer votre devoir de scribe.</>;
    }
    return <>Gain <strong>{xpNeeded} XP</strong> today to fulfill your scribal obligation.</>;
  };

  const getQuotaLabel = () => {
    if (language === 'ar') return 'تحديد المطلوب لكتاباتك اليومية:';
    if (language === 'es') return 'Ajustar cuota diaria de escritura:';
    if (language === 'fr') return "Ajuster le quota d'écriture quotidien:";
    return 'Adjust daily writing quota:';
  };

  const getApplyLabel = () => {
    if (language === 'ar') return 'تطبيق';
    if (language === 'es') return 'Aplicar';
    if (language === 'fr') return 'Appliquer';
    return 'Apply';
  };

  // SVG Progress Ring calculations
  const radius = 34;
  const strokeWidth = 6;
  const circumference = 2 * Math.PI * radius; // approx 213.6
  const progressRatio = Math.min(xpEarnedToday / dailyGoal, 1);
  const strokeDashoffset = circumference - (progressRatio * circumference);
  const percentage = Math.round(progressRatio * 100);

  const goalPresets = [20, 50, 100, 150];

  return (
    <div 
      id="daily-goal-widget" 
      className="p-5 rounded-3xl border-2 border-[#C5A02B]/30 glass-papyrus-panel flex flex-col relative overflow-hidden shadow-md"
    >
      {/* Visual Header */}
      <h4 className="text-xs uppercase font-serif font-black tracking-widest text-[#C5A02B] mb-3.5 flex items-center justify-between">
        <span className="flex items-center gap-1">
          <Target className="w-3.5 h-3.5" />
          <span>𓂀 {t.daily_target}</span>
        </span>
        <button
          onClick={() => {
            if (isSoundEnabled) playButtonSound();
            setIsEditingGoal(prev => !prev);
            setCustomGoalInput(String(dailyGoal));
          }}
          className="p-1 hover:bg-[#C5A02B]/10 rounded-lg text-[#103064] dark:text-[#EADFC9] transition-all cursor-pointer"
          title="Change Daily XP Target"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>
      </h4>

      {/* Main progress tracking ring display */}
      <div className="flex items-center gap-4">
        {/* Progress Ring Visual */}
        <div className="relative w-20 h-20 flex items-center justify-center flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background circle outline */}
            <circle
              cx="40"
              cy="40"
              r={radius}
              className="stroke-stone-200/60 dark:stroke-stone-700/60 fill-transparent"
              strokeWidth={strokeWidth}
            />
            {/* Animated foreground ring */}
            <motion.circle
              cx="40"
              cy="40"
              r={radius}
              className="stroke-[#103064] dark:stroke-[#E5A93C] fill-transparent"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              strokeLinecap="round"
            />
          </svg>
          
          {/* Internal hieroglyph or trophy state */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            {percentage >= 100 ? (
              <span className="text-xl animate-pulse text-amber-500 dark:text-amber-400 select-none" title="Divine Sun disk of Ra!">
                𓇳
              </span>
            ) : (
              <span className="text-[10px] font-mono font-bold text-[#103064] dark:text-[#EADFC9]">
                {percentage}%
              </span>
            )}
          </div>
        </div>

        {/* Text descriptions */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-serif font-black text-stone-850 dark:text-[#FAFAF9] leading-tight">
            {xpEarnedToday} / {dailyGoal} <span className="text-[10px] uppercase font-mono tracking-wider text-amber-600 dark:text-amber-400">{t.xp}</span>
          </p>
          <p className="text-[11px] text-stone-500 dark:text-stone-300 mt-1 leading-snug">
            {percentage >= 100 ? (
              <span className="text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1">
                <Check className="w-3.5 h-3.5 inline" /> {t.goal_met}
              </span>
            ) : (
              <span>{getDailyInstructionText()}</span>
            )}
          </p>
        </div>
      </div>

      {/* Goal Target Editing Drawer Overlay */}
      <AnimatePresence>
        {isEditingGoal && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden mt-4 pt-3.5 border-t border-amber-200/50"
          >
            <p className="text-[10px] font-mono uppercase text-stone-400 dark:text-stone-400 tracking-wider mb-2 font-bold">
              {getQuotaLabel()}
            </p>
            
            {/* Quick target selectors */}
            <div className="grid grid-cols-4 gap-1.5 mb-2.5">
              {goalPresets.map(preset => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleSelectGoal(preset)}
                  className={`py-1 rounded-xl text-[11px] font-mono transition-all font-bold border cursor-pointer ${
                    dailyGoal === preset
                      ? 'bg-[#103064] dark:bg-[#C5A02B] text-white dark:text-stone-950 border-[#C5A02B]/60'
                      : 'bg-white dark:bg-stone-850 text-stone-700 dark:text-stone-200 hover:bg-stone-50 border-stone-200 dark:border-stone-700'
                  }`}
                >
                  {preset} {t.xp}
                </button>
              ))}
            </div>

            {/* Custom option */}
            <form onSubmit={handleCustomGoalSubmit} className="flex gap-1.5 items-center">
              <input
                type="number"
                min="5"
                max="500"
                value={customGoalInput}
                onChange={e => setCustomGoalInput(e.target.value)}
                className="flex-1 px-3 py-1 bg-white border border-stone-200 focus:border-[#103064] focus:outline-none rounded-xl text-xs font-mono"
                placeholder="..."
              />
              <button
                type="submit"
                className="bg-[#103064] dark:bg-[#C5A02B] hover:bg-[#1E4D8A] dark:hover:bg-amber-500 text-white dark:text-stone-950 px-3 py-1 rounded-xl font-serif text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>{getApplyLabel()}</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
