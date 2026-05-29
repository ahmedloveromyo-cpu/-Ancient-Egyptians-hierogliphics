import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles, BookOpen, Volume2, HelpCircle } from 'lucide-react';
import { LessonNode } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface LessonInfoModalProps {
  lesson: LessonNode;
  onClose: () => void;
  onStartQuiz: () => void;
}

export default function LessonInfoModal({ lesson, onClose, onStartQuiz }: LessonInfoModalProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const fact = lesson.funFacts[currentSlide];

  const nextSlide = () => {
    if (currentSlide < lesson.funFacts.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        id="lesson-info-modal"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-[#FDFBF7] border-2 border-[#EADFC9] rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Modal Header */}
        <div id="modal-header" className="relative p-5 border-b border-[#EADFC9] bg-gradient-to-r from-[#F5EFEB] to-[#FDFBF7] flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#C5A02B] font-bold">Concept Flashcards</span>
            <h3 className="text-lg font-serif font-bold text-[#103064]">{lesson.title} — Info</h3>
          </div>
          <button
            id="close-modal-btn"
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full p-2 transition-all font-bold"
          >
            ✕
          </button>
        </div>

        {/* Informational Flashcard Area */}
        <div id="flashcard-body" className="p-6 flex-1 flex flex-col justify-between min-h-[380px]">
          {/* Progress Indicators */}
          <div className="flex items-center justify-center gap-1.5 mb-4">
            {lesson.funFacts.map((_, idx) => (
              <span
                key={idx}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? 'w-8 bg-[#103064]' : 'w-2 bg-stone-200'
                }`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col items-center text-center justify-center py-4"
            >
              {/* Huge stylized Egyptian Hieroglyphic Display */}
              <div className="relative group mb-5">
                <div className="absolute inset-0 bg-[#C5A02B]/10 rounded-full blur-xl scale-125 group-hover:scale-150 transition-all duration-300" />
                <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full bg-gradient-to-b from-[#FFFDF7] to-[#F2EADA] border-2 border-[#C5A02B] shadow-inner flex flex-col items-center justify-center select-none">
                  <span className="text-5xl md:text-6xl text-stone-800 drop-shadow-sm font-serif">
                    {fact.glyph}
                  </span>
                  <div className="absolute bottom-2 bg-[#103064] text-[#F1C40F] text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full shadow border border-[#C5A02B]">
                    /{fact.phonetic}/
                  </div>
                </div>
              </div>

              {/* Title & Description of facts */}
              <h4 className="text-xl font-serif font-bold text-[#103064] mb-2 flex items-center gap-1.5 justify-center">
                <Sparkles className="w-5 h-5 text-[#C5A02B] fill-[#C5A02B]/10" />
                {fact.title}
              </h4>

              <p className="text-[13px] text-stone-500 font-mono tracking-wide uppercase mb-3">
                Meaning: <span className="text-[#C5A02B] font-bold">{fact.meaning}</span>
              </p>

              <p className="text-sm text-stone-600 leading-relaxed max-w-sm">
                {fact.description}
              </p>

              {/* Outstanding Highlighted Funny Mnemonic Trigger */}
              {fact.mnemonic && (
                <div className="mt-5 w-full bg-amber-50/80 border border-[#C5A02B]/40 rounded-2xl p-3.5 max-w-sm mx-auto shadow-xs transition-all hover:shadow-sm">
                  <span className="text-[9px] uppercase font-bold text-[#C5A02B] tracking-widest block mb-1 font-serif">
                    💡 Scribe's Funny Memory Hook
                  </span>
                  <p className="text-xs text-stone-700 italic font-semibold leading-relaxed">
                    "{fact.mnemonic}"
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation controls */}
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-stone-100 pt-5">
            <button
              id="prev-slide-btn"
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className={`flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currentSlide === 0
                  ? 'text-ston-300 opacity-40 cursor-not-allowed'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            {currentSlide === lesson.funFacts.length - 1 ? (
              <motion.button
                id="start-quiz-btn"
                whileTap={{ scale: 0.97 }}
                onClick={onStartQuiz}
                className="flex items-center gap-2 bg-[#103064] hover:bg-[#1A3D73] text-white px-6 py-2.5 rounded-2xl text-xs md:text-sm font-bold shadow-md border-b-4 border-[#071937] hover:translate-y-[1px] hover:border-b-2 transition-all uppercase tracking-wider"
              >
                <BookOpen className="w-4 h-4 text-[#F1C40F]" /> Start Learning Quiz!
              </motion.button>
            ) : (
              <button
                id="next-slide-btn"
                onClick={nextSlide}
                className="flex items-center gap-1 bg-[#F5EFEB] hover:bg-[#EADFC9] text-stone-700 px-4 py-2 rounded-xl text-xs font-bold transition-all border border-[#EADFC9]"
              >
                Next <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
