import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Globe, Sun, Moon, Volume2, VolumeX, RotateCcw, Check, Sparkles } from 'lucide-react';
import { Language, TRANSLATIONS } from '../utils/translations';
import { playButtonSound } from '../utils/audio';

interface SettingsModalProps {
  onClose: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: 'white' | 'black';
  onThemeChange: (theme: 'white' | 'black') => void;
  isSoundEnabled: boolean;
  onToggleSound: () => void;
  onReset: () => void;
  themeHue: number;
  onThemeHueChange: (hue: number) => void;
}

export default function SettingsModal({
  onClose,
  language,
  onLanguageChange,
  theme,
  onThemeChange,
  isSoundEnabled,
  onToggleSound,
  onReset,
  themeHue,
  onThemeHueChange,
}: SettingsModalProps) {
  const t = TRANSLATIONS[language];

  const handleLangSelect = (lang: Language) => {
    if (isSoundEnabled) playButtonSound();
    onLanguageChange(lang);
  };

  const handleThemeSelect = (newTheme: 'white' | 'black') => {
    if (isSoundEnabled) playButtonSound();
    onThemeChange(newTheme);
  };

  const handleResetClick = () => {
    if (window.confirm(t.reset_confirm)) {
      if (isSoundEnabled) playButtonSound();
      onReset();
    }
  };

  return (
    <div 
      id="settings-modal-overlay" 
      className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs"
    >
      {/* Tap outside to safely dismiss settings */}
      <div className="absolute inset-0" onClick={onClose} />

      <motion.div
        id="settings-modal-content"
        className="w-full max-w-md glass-papyrus-panel border-4 border-[#C5A02B]/65 rounded-[36px] shadow-2xl relative overflow-hidden z-10 p-6 md:p-8"
        initial={{ scale: 0.9, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
      >
        {/* Decorative Scriptorium Emblem */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#C5A02B]/10 text-[#103064] text-[9px] px-4 py-1.5 rounded-b-2xl font-mono tracking-widest border-x border-b border-[#C5A02B]/30 select-none">
          𓂀 SCRIPTUORUM OPTIONS 𓂀
        </div>

        {/* Close Switch */}
        <button
          id="close-settings-btn"
          onClick={() => {
            if (isSoundEnabled) playButtonSound();
            onClose();
          }}
          className="absolute right-4 top-4 p-2 text-stone-450 hover:text-[#103064] hover:bg-stone-100/60 rounded-full transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mt-5 mb-6">
          <h3 className="font-serif font-black text-2xl text-[#103064] tracking-tight">
            {t.settings_title}
          </h3>
          <p className="text-[10px] text-stone-500 mt-1 uppercase tracking-widest font-mono">
            Customize your ancient study environment
          </p>
        </div>

        {/* Setting Items list */}
        <div className="flex flex-col gap-5">
          {/* 1. Theme Picker (Black vs White) */}
          <div className="p-4 bg-amber-50/30 dark:bg-stone-900/10 border border-[#EADFC9] dark:border-[#C5A02B]/20 rounded-2xl">
            <label className="block text-xs font-serif font-black text-[#103064] uppercase tracking-wider mb-2.5">
              🎨 {t.theme_label}
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* White Theme Option */}
              <button
                type="button"
                onClick={() => handleThemeSelect('white')}
                className={`py-3 px-4 rounded-xl flex items-center justify-between border-2 transition-all cursor-pointer ${
                  theme === 'white'
                    ? 'bg-white border-[#103064] text-[#103064] shadow-sm'
                    : 'bg-stone-50/60 border-stone-200/80 text-stone-600 hover:bg-stone-100/40'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Sun className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span className="text-xs font-serif font-bold">{t.theme_white}</span>
                </span>
                {theme === 'white' && <Check className="w-3.5 h-3.5 text-[#103064] stroke-[3]" />}
              </button>

              {/* Black Theme Option */}
              <button
                type="button"
                onClick={() => handleThemeSelect('black')}
                className={`py-3 px-4 rounded-xl flex items-center justify-between border-2 transition-all cursor-pointer ${
                  theme === 'black'
                    ? 'bg-stone-900 border-[#C5A02B]/80 text-[#FFFDF7] shadow-sm'
                    : 'bg-stone-800/10 border-stone-200/80 text-stone-500 hover:bg-stone-100/40'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Moon className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-serif font-bold">{t.theme_black}</span>
                </span>
                {theme === 'black' && <Check className="w-3.5 h-3.5 text-[#C5A02B] stroke-[3]" />}
              </button>
            </div>

            {/* Accent Color Slider Option */}
            <div className="mt-4 pt-4 border-t border-[#EADFC9]/50 dark:border-stone-800/60">
              <label className="block text-xs font-serif font-black text-[#103064] dark:text-[#EADFC9] uppercase tracking-wider mb-2 flex justify-between items-center select-none">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                  <span>{t.slider_label}</span>
                </span>
                <span className="font-mono text-xs font-bold text-[#103064] dark:text-amber-200 px-2 py-0.5 bg-amber-100/60 dark:bg-stone-800 rounded-md">
                  {themeHue}°
                </span>
              </label>
              
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={themeHue}
                  onChange={(e) => {
                    const nextHue = Number(e.target.value);
                    onThemeHueChange(nextHue);
                  }}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer focus:outline-none accent-amber-500"
                  style={{
                    background: 'linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)',
                    WebkitAppearance: 'none'
                  }}
                />
              </div>
              <p className="text-[9px] text-stone-550 dark:text-stone-400 mt-1.5 leading-relaxed">
                {language === 'ar' ? 'اسحب لتغيير درجة لون طوق الفراعنة ولون الأكاديمية بالكامل.' : 
                 language === 'es' ? 'Desliza para cambiar el color primario de la academia.' : 
                 language === 'fr' ? 'Faites glisser pour changer la couleur de l\'académie.' : 
                 'Drag to shift the color scheme of the entire Scriptorium.'}
              </p>
            </div>
          </div>

          {/* 2. Language Selector (en, ar, es, fr) */}
          <div className="p-4 bg-amber-50/30 dark:bg-stone-900/10 border border-[#EADFC9] dark:border-[#C5A02B]/20 rounded-2xl">
            <label className="block text-xs font-serif font-black text-[#103064] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#C5A02B]" />
              <span>{t.language_label}</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleLangSelect('en')}
                className={`py-2 px-3 rounded-xl border text-xs font-serif flex items-center justify-between transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#103064] text-white border-transparent shadow-xs font-bold'
                    : 'bg-white text-stone-700 hover:bg-stone-50 border-stone-200'
                }`}
              >
                <span>English (EN)</span>
                {language === 'en' && <Check className="w-3 h-3 text-amber-300" />}
              </button>

              <button
                type="button"
                onClick={() => handleLangSelect('ar')}
                className={`py-2 px-3 rounded-xl border text-xs font-serif flex items-center justify-between transition-all cursor-pointer ${
                  language === 'ar'
                    ? 'bg-[#103064] text-white border-transparent shadow-xs font-bold'
                    : 'bg-white text-stone-700 hover:bg-stone-50 border-stone-200'
                }`}
              >
                <span dir="rtl">العربية (AR)</span>
                {language === 'ar' && <Check className="w-3 h-3 text-amber-300" />}
              </button>

              <button
                type="button"
                onClick={() => handleLangSelect('es')}
                className={`py-2 px-3 rounded-xl border text-xs font-serif flex items-center justify-between transition-all cursor-pointer ${
                  language === 'es'
                    ? 'bg-[#103064] text-white border-transparent shadow-xs font-bold'
                    : 'bg-white text-stone-700 hover:bg-stone-50 border-stone-200'
                }`}
              >
                <span>Español (ES)</span>
                {language === 'es' && <Check className="w-3 h-3 text-amber-300" />}
              </button>

              <button
                type="button"
                onClick={() => handleLangSelect('fr')}
                className={`py-2 px-3 rounded-xl border text-xs font-serif flex items-center justify-between transition-all cursor-pointer ${
                  language === 'fr'
                    ? 'bg-[#103064] text-white border-transparent shadow-xs font-bold'
                    : 'bg-white text-stone-700 hover:bg-stone-50 border-stone-200'
                }`}
              >
                <span>Français (FR)</span>
                {language === 'fr' && <Check className="w-3 h-3 text-amber-300" />}
              </button>
            </div>
          </div>

          {/* 3. Audio / Sound Controls */}
          <div className="flex items-center justify-between p-4 bg-amber-50/30 dark:bg-stone-900/10 border border-[#EADFC9] dark:border-[#C5A02B]/20 rounded-2xl">
            <div>
              <p className="text-xs font-serif font-black text-[#103064] uppercase tracking-wider">
                🔔 Scribe Audio Chimes
              </p>
              <p className="text-[10px] text-stone-500 mt-0.5 font-light">
                Toggle atmospheric writing sounds
              </p>
            </div>
            <button
              id="settings-sound-switch"
              onClick={onToggleSound}
              className={`p-2.5 rounded-xl border transition-all duration-300 flex items-center justify-center cursor-pointer ${
                isSoundEnabled
                  ? 'bg-[#103064]/10 border-[#103064]/20 text-[#103064] hover:bg-[#103064]/20'
                  : 'bg-stone-200/50 border-stone-200 text-stone-400 hover:bg-stone-200/80 hover:text-stone-600'
              }`}
            >
              {isSoundEnabled ? <Volume2 className="w-4 h-4 animate-bounce" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>

          {/* 4. Danger Zone (Reset Progress) */}
          <div className="p-4 bg-red-50/40 border border-red-200/70 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-xs font-serif font-black text-red-800 uppercase tracking-wider">
                ☣️ Danger Sanctuary
              </p>
              <p className="text-[10px] text-red-600 mt-0.5 font-light">
                Erase all scrolls & lessons
              </p>
            </div>
            <button
              onClick={handleResetClick}
              className="py-1.5 px-3 bg-red-100/90 hover:bg-red-200 text-red-700 border border-red-200 rounded-xl font-serif text-[11px] font-bold transition-all flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.reset_tooltip}</span>
            </button>
          </div>
        </div>

        {/* Footer Done action */}
        <button
          onClick={() => {
            if (isSoundEnabled) playButtonSound();
            onClose();
          }}
          className="w-full mt-6 py-3.5 bg-gradient-to-r from-[#103064] to-[#1E4D8A] hover:from-[#1A4582] hover:to-[#225BA3] text-white rounded-2xl font-serif text-sm font-bold tracking-wider shadow-md border border-[#C5A02B]/80 transition-all active:scale-[0.98] flex items-center justify-center gap-2 hover:shadow-lg cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#F1C40F]" />
          <span>{t.close}</span>
        </button>
      </motion.div>
    </div>
  );
}
