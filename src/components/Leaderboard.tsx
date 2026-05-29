import React from 'react';
import { Trophy, Medal, Crown, Sparkles, UserCheck } from 'lucide-react';
import { UserStats } from '../types';

interface LeaderboardProps {
  stats: UserStats;
  currentUserName?: string;
  currentUserAvatar?: string;
}

interface LeaderboardEntry {
  name: string;
  title: string;
  xp: number;
  avatar: string;
  isCurrentUser: boolean;
}

export default function Leaderboard({ stats, currentUserName, currentUserAvatar }: LeaderboardProps) {
  // Static mock leaders with high score targets
  const mockScribes: LeaderboardEntry[] = [
    {
      name: 'Champollion Jr.',
      title: 'Stone Decipherer',
      xp: 450,
      avatar: '𓆣',
      isCurrentUser: false
    },
    {
      name: 'Princess Neferet',
      title: 'Court Calligrapher',
      xp: 290,
      avatar: '𓁐',
      isCurrentUser: false
    },
    {
      name: 'High Priest Imhotep',
      title: 'Pyramid Architect',
      xp: 180,
      avatar: '𓀾',
      isCurrentUser: false
    },
    {
      name: 'User Scribe (You)',
      title: 'Apprentice Scribe',
      xp: stats.xpPoints,
      avatar: '𓁶',
      isCurrentUser: true
    },
    {
      name: 'Scribe Amenhotep',
      title: 'Papyrus Conservator',
      xp: 95,
      avatar: '𓀠',
      isCurrentUser: false
    },
    {
      name: 'Cleopatra\'s Guest',
      title: 'Nile Explorer',
      xp: 40,
      avatar: '𓆙',
      isCurrentUser: false
    }
  ];

  // Dynamically slide the user into the leaderboard list at their true rank
  const sortedScribes = [...mockScribes]
    // Filter out the dummy placeholder user and inject the user's live statistics
    .map(scribe => {
      if (scribe.isCurrentUser) {
        return {
          ...scribe,
          name: currentUserName || 'User Scribe (You)',
          avatar: currentUserAvatar || '𓁶',
          xp: stats.xpPoints,
          title: stats.xpPoints >= 100 
            ? 'Master Scribe' 
            : stats.xpPoints >= 50 
            ? 'Journeyman Copyist' 
            : 'Apprentice Scribe'
        };
      }
      return scribe;
    })
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 5); // Display top 5

  return (
    <div id="leaderboard-card-container" className="bg-[#FFFDF7] border-2 border-[#EADFC9] rounded-3xl p-5 shadow-md overflow-hidden relative">
      {/* Decorative papyrus style banner header */}
      <div className="flex items-center justify-between mb-4 border-b border-stone-100 pb-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500 fill-amber-500/10" />
          <h3 className="font-serif font-black text-[#103064] text-xs uppercase tracking-wider">
            Scribe Leaders
          </h3>
        </div>
        <span className="text-[10px] text-stone-400 font-mono tracking-widest uppercase">
          𓂀 Live Rank
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {sortedScribes.map((scribe, index) => {
          const rank = index + 1;
          const isGold = rank === 1;
          const isSilver = rank === 2;
          const isBronze = rank === 3;

          return (
            <div
              id={`leader-rank-${rank}`}
              key={scribe.name}
              className={`flex items-center justify-between p-2.5 rounded-xl border transition-all duration-300 ${
                scribe.isCurrentUser
                  ? 'bg-gradient-to-r from-amber-500/15 via-[#103064]/5 to-transparent border-[#C5A02B] shadow-inner ring-1 ring-amber-500/10'
                  : 'bg-white/60 border-stone-100/80 hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Positional Icons / Numbers */}
                <div className="w-6 h-6 flex items-center justify-center font-mono text-xs font-bold text-stone-500">
                  {isGold ? (
                    <Crown className="w-4 h-4 text-amber-500 fill-amber-100" />
                  ) : isSilver ? (
                    <Medal className="w-4 h-4 text-stone-400" />
                  ) : isBronze ? (
                    <Medal className="w-4 h-4 text-amber-600" />
                  ) : (
                    rank
                  )}
                </div>

                {/* Hieroglyphic Avatar Portrait */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-lg select-none border border-stone-200 shadow-2xs ${
                  scribe.isCurrentUser ? 'bg-amber-100 border-[#C5A02B]/40 text-[#103064]' : 'bg-stone-50 text-stone-655'
                }`}>
                  {scribe.avatar}
                </div>

                {/* Name & Academic Title */}
                <div>
                  <h4 className={`text-xs font-bold flex items-center gap-1 leading-tight ${
                    scribe.isCurrentUser ? 'text-[#103064] font-serif font-extrabold' : 'text-stone-700'
                  }`}>
                    {scribe.name}
                    {scribe.isCurrentUser && (
                      <span className="text-[8px] px-1.5 py-0.5 bg-[#103064] text-white rounded-full font-sans">
                        You
                      </span>
                    )}
                  </h4>
                  <p className="text-[9px] text-stone-400 leading-none mt-0.5 uppercase tracking-wider">
                    {scribe.title}
                  </p>
                </div>
              </div>

              {/* Gained XP */}
              <div className="text-right">
                <span className="text-xs font-mono font-bold text-[#103064]">
                  {scribe.xp} <span className="text-[8px] font-sans text-stone-450 uppercase tracking-widest">XP</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
