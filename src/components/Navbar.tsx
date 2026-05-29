import React from 'react';
import { Flame, Heart, Sparkles, RotateCcw, Volume2, VolumeX, Settings } from 'lucide-react';
import { UserStats } from '../types';
import { playButtonSound } from '../utils/audio';
import { Language, TRANSLATIONS } from '../utils/translations';

interface UserSession {
  username: string;
  email: string;
  avatar: string;
}

interface NavbarProps {
  stats: UserStats;
  currentUser: UserSession | null;
  language: Language;
  onOpenAuth: () => void;
  onLogout: () => void;
  onReset: () => void;
  onRefill: () => void;
  isSoundEnabled: boolean;
  onToggleSound: () => void;
  onOpenSettings: () => void;
}

export default function Navbar({
  stats,
  currentUser,
  language,
  onOpenAuth,
  onLogout,
  onReset,
  onRefill,
  isSoundEnabled,
  onToggleSound,
  onOpenSettings,
}: NavbarProps) {
  const t = TRANSLATIONS[language];

  const handleToggleSound = () => {
    onToggleSound();
    // Play a brief click confirmation sound if enabled after toggling
    if (!isSoundEnabled) {
      setTimeout(() => {
        playButtonSound();
      }, 50);
    }
  };

  const handleRefillClick = () => {
    if (isSoundEnabled) playButtonSound();
    onRefill();
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-md border-b-2 border-[#EADFC9] px-4 py-3 shadow-md transition-all">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        {/* Logo and App Title with highly polished details */}
        <div id="app-logo" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#103064] to-[#1E4D8A] flex items-center justify-center text-white shadow-md border border-[#C5A02B] transition-transform duration-300 group-hover:rotate-12">
            <span className="font-serif text-xl font-bold tracking-widest text-[#F1C40F] select-none">𓋹</span>
          </div>
          <div>
            <h1 className="text-sm font-serif font-black text-[#103064] leading-tight flex items-center gap-1 md:text-base">
              {language === 'en' ? (
                <>Scribe <span className="text-[#C5A02B] transition-colors group-hover:text-amber-500">𓏏</span> Academy</>
              ) : (
                <span>{t.app_title}</span>
              )}
            </h1>
            <p className="text-[10px] font-sans font-medium text-stone-500 uppercase tracking-widest leading-none hidden xs:block">
              {t.app_subtitle}
            </p>
          </div>
        </div>

        {/* Stats Controls and Audio Toggle Actions */}
        <div id="stats-controls" className="flex items-center gap-2.5 md:gap-4">
          {/* Streak Indicator */}
          <div 
            id="stat-streak" 
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all hover:scale-105 ${
              stats.streakDays > 5
                ? 'bg-amber-100/90 border-amber-400 ring-2 ring-amber-400/20 shadow-md transform hover:scale-110'
                : 'bg-amber-50 border-amber-200/80 shadow-xs'
            }`} 
            title="Scribe Streak Days"
          >
            <Flame className={`w-4 h-4 text-amber-500 fill-amber-500 ${stats.streakDays > 5 ? 'animate-flicker' : 'animate-pulse'}`} />
            <span className={`text-xs font-mono font-bold ${stats.streakDays > 5 ? 'text-amber-900 scale-105 filter drop-shadow-[0_1px_1px_rgba(251,146,60,0.15)]' : 'text-amber-800'}`}>
              {stats.streakDays}
            </span>
          </div>

          {/* XP Indicator */}
          <div 
            id="stat-xp" 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 shadow-xs transition-transform hover:scale-105" 
            title="Earned XP Points"
          >
            <Sparkles className="w-4 h-4 text-[#103064]" />
            <span className="text-xs font-bold text-[#103064] font-mono">
              {stats.xpPoints} <span className="text-[9px] font-sans text-stone-450 font-bold uppercase tracking-wider">XP</span>
            </span>
          </div>

          {/* Hearts / Lives Refiller */}
          <button
            id="stat-hearts-btn"
            onClick={stats.hearts < stats.maxHearts ? handleRefillClick : undefined}
            disabled={stats.hearts >= stats.maxHearts}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all duration-300 shadow-xs ${
              stats.hearts === 0
                ? 'bg-red-100 border-red-300 text-red-600 animate-bounce cursor-pointer hover:bg-red-200'
                : 'bg-rose-50 border-rose-200 text-rose-600'
            } ${stats.hearts < stats.maxHearts ? 'hover:bg-rose-100/90 active:scale-95 cursor-pointer' : ''}`}
            title={stats.hearts < stats.maxHearts ? 'Restore Heart' : 'Hearts Full'}
          >
            <Heart className={`w-3.5 h-3.5 fill-current ${stats.hearts === 0 ? 'scale-110' : ''}`} />
            <span className="text-xs font-bold font-mono">
              {stats.hearts}/{stats.maxHearts}
            </span>
          </button>

          {/* Golden Sound Feedback Toggle Control */}
          <button
            id="sound-toggle-btn"
            onClick={handleToggleSound}
            className={`p-2 rounded-xl border transition-all duration-300 flex items-center justify-center cursor-pointer shadow-xs ${
              isSoundEnabled
                ? 'bg-[#103064]/5 border-[#103064]/20 text-[#103064] hover:bg-[#103064]/10 hover:border-[#103064]/40'
                : 'bg-stone-100 border-stone-200 text-stone-400 hover:bg-stone-200/80 hover:text-stone-650'
            }`}
            title={isSoundEnabled ? 'Disable Audio Feedback' : 'Enable Audio Feedback'}
          >
            {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Scriptorium Settings Icon Trigger */}
          <button
            id="settings-trigger-btn"
            onClick={() => {
              if (isSoundEnabled) playButtonSound();
              onOpenSettings();
            }}
            className="p-2 text-stone-400 hover:text-[#103064] dark:hover:text-[#FAEDD3] hover:bg-[#C5A02B]/15 border border-transparent hover:border-[#C5A02B]/35 rounded-xl transition-all cursor-pointer"
            title={t.settings_title}
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* User Sign In and Profile actions */}
          {currentUser ? (
            <div className="relative group">
              <button
                id="user-profile-menu-btn"
                className="flex items-center gap-1.5 p-1 rounded-full border border-[#C5A02B]/40 hover:border-[#C5A02B] bg-gradient-to-br from-amber-50 to-white hover:bg-amber-100/30 shadow-xs cursor-pointer transition-all duration-300"
                title={`Profile: ${currentUser.username}`}
              >
                <span className="w-8 h-8 rounded-full bg-[#103064] text-[#F1C40F] flex items-center justify-center text-lg select-none ring-1 ring-[#C5A02B]/25 font-semibold">
                  {currentUser.avatar}
                </span>
                <span className="text-xs font-serif font-black text-[#103064] hidden sm:inline-block pr-2 max-w-[85px] truncate">
                  {currentUser.username}
                </span>
              </button>
              
              <div className="absolute right-0 mt-2 w-48 bg-[#FFFDF7] border-2 border-[#C5A02B]/30 rounded-2xl shadow-lg opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-50 p-2.5">
                <div className="px-2 py-1.5 border-b border-[#C5A02B]/15 mb-2">
                  <p className="text-[9px] uppercase font-mono tracking-widest text-[#C5A02B] font-bold">Egyptian Scholar</p>
                  <p className="text-xs font-serif font-black text-stone-750 truncate">{currentUser.username}</p>
                  <p className="text-[10px] font-mono text-stone-400 truncate">{currentUser.email}</p>
                </div>
                <button
                  onClick={() => {
                    if (isSoundEnabled) playButtonSound();
                    onLogout();
                  }}
                  className="w-full text-left px-2 py-1.5 text-xs text-red-600 hover:bg-red-50 hover:text-red-700 rounded-xl transition-all font-serif font-black flex items-center gap-1.5 cursor-pointer"
                >
                  <span>𓂀 {t.exit}</span>
                </button>
              </div>
            </div>
          ) : (
            <button
              id="sign-in-nav-btn"
              onClick={() => {
                if (isSoundEnabled) playButtonSound();
                onOpenAuth();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C5A02B]/40 hover:border-[#103064] bg-[#103064]/5 hover:bg-[#103064] hover:text-white text-[#103064] font-serif font-black text-xs transition-all cursor-pointer shadow-2xs hover:shadow-sm"
              title={t.sign_in}
            >
              <span className="text-[10px] font-sans">𓂀</span>
              <span>{t.sign_in}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
