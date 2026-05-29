import React from 'react';
import { motion } from 'motion/react';
import { Bird, Radio, Binary, Crown, Lock, CheckCircle2, ChevronRight, Play, Trophy, HelpCircle, Star, Sparkles } from 'lucide-react';
import { LessonNode, UserStats } from '../types';

interface ProgressTreeProps {
  lessons: LessonNode[];
  stats: UserStats;
  onSelectNode: (node: LessonNode) => void;
}

const getLessonIcon = (iconName: string) => {
  switch (iconName) {
    case 'Bird':
      return <Bird className="w-6 h-6 text-inherit" />;
    case 'Radio':
      return <Radio className="w-6 h-6 text-inherit" />;
    case 'Binary':
      return <Binary className="w-6 h-6 text-inherit" />;
    case 'Crown':
      return <Crown className="w-6 h-6 text-inherit" />;
    default:
      return <Bird className="w-6 h-6 text-inherit" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'birds':
      return 'bg-emerald-500 border-emerald-600 text-white';
    case 'sounds':
      return 'bg-blue-600 border-blue-700 text-white';
    case 'numbers':
      return 'bg-amber-500 border-amber-600 text-white';
    case 'royalty':
      return 'bg-purple-600 border-purple-700 text-white';
    case 'nature':
      return 'bg-teal-600 border-teal-700 text-white';
    case 'household':
      return 'bg-rose-500 border-rose-600 text-white';
    default:
      return 'bg-amber-600 border-amber-700 text-white';
  }
};

export default function ProgressTree({ lessons, stats, onSelectNode }: ProgressTreeProps) {
  return (
    <div className="max-w-xl mx-auto px-4 py-8 pb-16 flex flex-col items-center">
      
      {/* Intro Header */}
      <div className="text-center mb-10">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-block p-2 rounded-xl bg-amber-50 border border-amber-200 text-[#C5A02B] mb-3 text-sm font-serif font-bold"
        >
          𓋹 CHOOSE YOUR PATH 𓂀
        </motion.div>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#103064] tracking-tight">
          Egyptological Progress
        </h2>
        <p className="text-stone-500 text-xs md:text-sm max-w-sm mx-auto mt-2">
          Start from the sacred avian basics and ascend to decoding royal names fit for Pharaohs.
        </p>
      </div>

      {/* Progress Tree Nodes List */}
      <div id="progress-tree-path" className="relative flex flex-col items-center w-full max-w-md gap-16">
        {/* Connection Trail (Scribing rope) */}
        <div className="absolute top-[80px] bottom-[100px] w-1 border-2 border-dashed border-[#C5A02B]/40 rounded-full left-1/2 -translate-x-1/2 z-0" />

        {lessons.map((lesson, idx) => {
          const isCompleted = stats.completedNodes.includes(lesson.id);
          const isUnlocked = stats.unlockedNodes.includes(lesson.id);
          const isLocked = !isUnlocked;
          
          // Align alternation: left, center, right to give Duolingo path feeling
          const offsetStyle = idx % 3 === 0
            ? 'sm:-translate-x-12'
            : idx % 3 === 2
            ? 'sm:translate-x-12'
            : '';

          return (
            <motion.div
              layoutId={`node-card-${lesson.id}`}
              key={lesson.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.08, duration: 0.35 }}
              className={`relative z-10 w-full xs:w-80 sm:w-80 flex flex-col items-center ${offsetStyle}`}
            >
              {/* Floating Ornamental Hieroglyphs on Margins */}
              {idx === 0 && (
                <div className="absolute -left-12 top-6 text-xl text-[#C5A02B]/30 select-none animate-bounce" title="Horus Falcon">
                  𓅃
                </div>
              )}
              {idx === 1 && (
                <div className="absolute -right-12 top-8 text-2xl text-[#C5A02B]/30 select-none rotate-12 transition-all hover:rotate-45" title="Scarab Beetle">
                  𓆣
                </div>
              )}
              {idx === 2 && (
                <div className="absolute -left-12 top-8 text-2xl text-[#C5A02B]/30 select-none scale-x-[-1]" title="Wedjat Eye of Horus">
                  𓂀
                </div>
              )}
              {idx === 3 && (
                <div className="absolute -right-12 top-6 text-xl text-[#C5A02B]/30 select-none animate-pulse" title="Pharaoh Crown">
                  𓆥
                </div>
              )}
              {idx === 4 && (
                <div className="absolute -left-12 top-6 text-2xl text-[#C5A02B]/30 select-none" title="Sitting Cat">
                  𓃠
                </div>
              )}
              {idx === 5 && (
                <div className="absolute -right-12 top-8 text-2xl text-[#C5A02B]/30 select-none animate-pulse" title="Scribe Palette">
                  𓏞
                </div>
              )}
              {idx === 6 && (
                <div className="absolute -left-12 top-8 text-2xl text-[#C5A02B]/30 select-none rotate-12" title="Waving Flag">
                  𓊹
                </div>
              )}
              {idx === 7 && (
                <div className="absolute -right-12 top-6 text-2xl text-[#C5A02B]/30 select-none" title="Scribe Head">
                  𓁶
                </div>
              )}

              {/* Node Button Circle */}
              <motion.button
                id={`map-node-${lesson.id}`}
                whileHover={isUnlocked ? { scale: 1.08 } : {}}
                whileTap={isUnlocked ? { scale: 0.95 } : {}}
                disabled={isLocked}
                onClick={() => onSelectNode(lesson)}
                className={`w-20 h-20 rounded-full flex items-center justify-center border-4 relative transition-all duration-300 cursor-pointer shadow-lg ${
                  isCompleted
                    ? 'bg-[#103064] border-[#C5A02B] text-white'
                    : isUnlocked
                    ? getCategoryColor(lesson.category)
                    : 'bg-stone-100 border-stone-300 text-stone-400 cursor-not-allowed'
                }`}
              >
                {/* Active highlight ring */}
                {isUnlocked && !isCompleted && (
                  <span className="absolute -inset-2.5 rounded-full border-2 border-[#C5A02B] animate-ping opacity-45 pointer-events-none" />
                )}

                {/* Main Content inside the bubble */}
                <div className="flex flex-col items-center justify-center">
                  {isLocked ? (
                    <Lock className="w-6 h-6 text-stone-400" />
                  ) : isCompleted ? (
                    <CheckCircle2 className="w-8 h-8 text-[#F1C40F] fill-[#103064]" />
                  ) : (
                    getLessonIcon(lesson.icon)
                  )}
                </div>

                {/* Mini Crown/Star details for special level cards */}
                {lesson.category === 'royalty' && isUnlocked && (
                  <div className="absolute -top-3 -right-1 bg-[#F1C40F] text-stone-900 border border-[#C5A02B] rounded-full p-1 shadow">
                    <Crown className="w-3.5 h-3.5 fill-[#C5A02B]/10" />
                  </div>
                )}
              </motion.button>

              {/* Node Details Card below */}
              <div className="text-center mt-3.5 glass-papyrus-panel border border-[#C5A02B]/30 hover:border-[#C5A02B]/60 transition-all rounded-2xl px-4 py-2 w-full shadow-sm">
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-stone-400">
                    Module {idx + 1}
                  </span>
                  {isCompleted && (
                    <span className="text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-200 rounded px-1.5 py-0.5 font-bold uppercase font-mono">
                      Completed 𓏏
                    </span>
                  )}
                  {isUnlocked && !isCompleted && (
                    <span className="text-[9px] bg-[#103064]/5 text-[#103064] border border-[#103064]/20 rounded px-1.5 py-0.5 font-bold uppercase animate-pulse">
                      Ready
                    </span>
                  )}
                </div>
                <h4 className={`text-sm md:text-base font-serif font-bold ${isLocked ? 'text-stone-400' : 'text-[#103064]'}`}>
                  {lesson.title}
                </h4>
                <p className="text-xs text-stone-500 leading-none">
                  {lesson.subtitle}
                </p>
                
                {/* Reward Indicator */}
                <div className="flex items-center justify-center gap-1 mt-1.5 text-[10px] text-[#C5A02B] font-mono font-bold">
                  <Star className="w-3 h-3 fill-current" />
                  <span>+{lesson.xpReward} XP</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Additional Stats Achievement helper card */}
      <div id="bonus-info-widget" className="mt-16 bg-gradient-to-r from-[#103064] to-[#204E8C] text-[#FFFDF7] border border-[#C5A02B] p-5 rounded-3xl w-full max-w-sm text-center shadow-lg relative overflow-hidden">
        <div className="absolute right-[-10px] bottom-[-20px] text-5xl text-white/5 font-serif select-none">
          𓋹
        </div>
        <div className="flex justify-center mb-2">
          <Trophy className="w-8 h-8 text-[#F1C40F] animate-bounce" />
        </div>
        <h4 className="font-serif font-bold text-sm md:text-base text-[#F1C40F]">
          Scribe Initiation Track
        </h4>
        <p className="text-xs text-white/85 mt-1 leading-relaxed">
          Scribes spent years learning the 700+ glyphs! Completing these eight modules gets you the title of <strong className="text-[#F1C40F]">Master of Papyrus</strong>.
        </p>
      </div>
    </div>
  );
}
