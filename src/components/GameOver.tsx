import React from 'react';
import { motion } from 'motion/react';
import { Heart, RotateCcw, ShieldAlert, Award, ArrowLeft, RefreshCw, Sparkles } from 'lucide-react';

interface GameOverProps {
  onRefill: () => void;
  onGoHome: () => void;
}

export default function GameOver({ onRefill, onGoHome }: GameOverProps) {
  return (
    <div className="min-h-[calc(100vh-70px)] bg-[#FDFBF7] flex items-center justify-center p-4">
      <motion.div
        id="game-over-card"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white border-2 border-[#EADFC9] rounded-3xl p-8 max-w-sm w-full text-center shadow-xl relative overflow-hidden"
      >
        {/* Background ambient gold aura */}
        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-red-500 via-amber-500 to-red-500" />
        <div className="absolute -right-10 -bottom-10 text-8xl text-stone-100 select-none pointer-events-none">
          𓅓
        </div>

        {/* Broken symbol graphic */}
        <div className="flex justify-center mb-6 relative">
          <div className="w-24 h-24 rounded-full bg-red-50 border-2 border-red-200 flex items-center justify-center text-red-600 relative">
            <Heart className="w-12 h-12 fill-red-100 animate-pulse" />
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, repeatDelay: 1.5 }}
              className="absolute text-3xl font-bold select-none top-8 left-12 right-0 bottom-0 text-red-800"
            >
              ⚡
            </motion.div>
          </div>
        </div>

        {/* Informational Error messages */}
        <span className="text-[10px] uppercase tracking-widest font-bold text-red-500 block mb-1">
          OUT OF ENERGY
        </span>
        <h2 className="text-2xl font-serif font-bold text-[#103064] mb-3">
          Scribe blundered!
        </h2>
        
        <p className="text-sm text-stone-500 leading-relaxed mb-6">
          "Even the most seasoned master scribes blundered their stone carvings." 
          Your chisel is blunt. You've run out of hearts, but your learning doesn't have to stop!
        </p>

        {/* Action button options */}
        <div className="flex flex-col gap-3">
          {/* Refill Button */}
          <motion.button
            id="refill-hearts-over-btn"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRefill}
            className="w-full bg-[#103064] hover:bg-[#1A3D73] text-[#FFFDF7] py-3.5 rounded-2xl text-sm font-bold shadow-md border-b-4 border-[#071937] hover:translate-y-[1px] hover:border-b-2 transition-all uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-[#F1C40F] animate-spin" />
            Refill Energy & Try Again (Free)
          </motion.button>

          {/* Go Home Button */}
          <button
            id="go-home-over-btn"
            onClick={onGoHome}
            className="w-full bg-stone-100 hover:bg-stone-200 text-stone-700 py-3 rounded-2xl text-xs font-semibold transition-all border border-stone-300 uppercase tracking-widest flex items-center justify-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Lesson Map
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-1 text-[11px] text-[#C5A02B] font-mono font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Restores to full 5 hearts (❤️)</span>
        </div>
      </motion.div>
    </div>
  );
}
