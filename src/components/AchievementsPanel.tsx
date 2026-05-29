import React from 'react';
import { Trophy, Star, ShieldCheck, Flame, BookOpen, Clock, Heart, CheckCircle2 } from 'lucide-react';
import { UserStats } from '../types';

interface AchievementsPanelProps {
  stats: UserStats;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  glyph: string;
  isUnlocked: boolean;
  progressText: string;
}

export default function AchievementsPanel({ stats }: AchievementsPanelProps) {
  const achievements: Achievement[] = [
    {
      id: 'first_steps',
      title: 'Sacred Apprentice',
      description: 'Unlock the Birds module and take your first step on the Nile path.',
      glyph: '𓅓',
      isUnlocked: true,
      progressText: '100% Unlocked'
    },
    {
      id: 'bird_expert',
      title: 'Lord of the Aviary',
      description: 'Complete Basics 1 (Bird Signs) with standard high-honor transcriptions.',
      glyph: '𓅨',
      isUnlocked: stats.completedNodes.includes('basics_1'),
      progressText: stats.completedNodes.includes('basics_1') ? 'Completed' : '0/1 Completed'
    },
    {
      id: 'sound_expert',
      title: 'Sound Weaver',
      description: 'Translate symbols and hear the vowels speak in Phonograms (Sounds).',
      glyph: '𓆑',
      isUnlocked: stats.completedNodes.includes('phonograms'),
      progressText: stats.completedNodes.includes('phonograms') ? 'Completed' : '0/1 Completed'
    },
    {
      id: 'number_expert',
      title: 'Sphinx Calculator',
      description: 'Master Egyptian geometry and decimals in Numbers & Math.',
      glyph: '𓆼',
      isUnlocked: stats.completedNodes.includes('numbers'),
      progressText: stats.completedNodes.includes('numbers') ? 'Completed' : '0/1 Completed'
    },
    {
      id: 'all_expert',
      title: 'High Priest of Scribes',
      description: 'Decrypt royal Cartouches and claim absolute linguistic immortality.',
      glyph: '𓍹𓍺',
      isUnlocked: stats.completedNodes.includes('royalty'),
      progressText: stats.completedNodes.includes('royalty') ? 'Completed' : '0/1 Completed'
    },
    {
      id: 'high_xp',
      title: 'Papyrus Collector',
      description: 'Earn a total of 50 XP in your career across any lessons.',
      glyph: '𓏺',
      isUnlocked: stats.xpPoints >= 50,
      progressText: `${Math.min(stats.xpPoints, 50)}/50 XP`
    }
  ];

  const unlockedCount = achievements.filter(a => a.isUnlocked).length;

  return (
    <div id="achievements-card-container" className="bg-[#FFFDF7] border-2 border-[#EADFC9] rounded-3xl p-6 shadow-md">
      {/* Panel Header */}
      <div className="flex items-center justify-between mb-5 border-b border-stone-100 pb-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#C5A02B]" />
          <h3 className="font-serif font-bold text-[#103064] text-base">
            Scribe Trophies
          </h3>
        </div>
        <span className="text-xs bg-amber-50 text-[#C5A02B] border border-amber-200 px-2.5 py-1 rounded-full font-bold font-mono">
          {unlockedCount}/{achievements.length} Unlocked
        </span>
      </div>

      {/* Grid of Achievements */}
      <div className="flex flex-col gap-3.5">
        {achievements.map((achievement) => (
          <div
            id={`ach-item-${achievement.id}`}
            key={achievement.id}
            className={`p-3 rounded-2xl border flex items-center gap-3.5 transition-all duration-300 ${
              achievement.isUnlocked
                ? 'bg-gradient-to-r from-amber-50/40 to-indigo-50/10 border-amber-200/60 shadow-xs'
                : 'bg-stone-50/55 border-stone-200 opacity-60'
            }`}
          >
            {/* Hieroglyphic emblem container */}
            <div className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center font-serif text-xl border-2 relative ${
              achievement.isUnlocked
                ? 'bg-[#FFFDF7] border-[#C5A02B] text-amber-700 shadow-xs'
                : 'bg-stone-200/50 border-stone-300 text-stone-400'
            }`}>
              {achievement.glyph}
              {achievement.isUnlocked && (
                <span className="absolute bottom-[-2px] right-[-2px] bg-emerald-500 rounded-full p-0.5 text-white shadow">
                  <CheckCircle2 className="w-2.5 h-2.5 fill-current" />
                </span>
              )}
            </div>

            {/* Achievement details */}
            <div className="flex-1 min-w-0">
              <h4 className={`text-xs md:text-sm font-serif font-bold ${achievement.isUnlocked ? 'text-[#103064]' : 'text-stone-400'}`}>
                {achievement.title}
              </h4>
              <p className="text-[10px] md:text-xs text-stone-500 line-clamp-2 md:line-clamp-none mt-0.5">
                {achievement.description}
              </p>
            </div>

            {/* Progress Badge */}
            <div className="text-[9px] font-mono font-bold text-[#C5A02B]">
              {achievement.progressText}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
