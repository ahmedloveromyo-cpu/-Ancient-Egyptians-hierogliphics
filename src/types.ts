export type QuestionType = 'MULTIPLE_CHOICE' | 'TAP_TO_TRANSLATE' | 'SOUND_MATCH';

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  instructions: string;
  glyphSymbol?: string; // The hieroglyphic string or single character being quizzed
  correctAnswer: string; // The correct translation / matching sound / exact string
  explanation?: string; // Egyptological notes for why it's correct
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'MULTIPLE_CHOICE';
  options: string[]; // Options to choose from (one of which is correctAnswer)
}

export interface TapToTranslateQuestion extends BaseQuestion {
  type: 'TAP_TO_TRANSLATE';
  optionsPool: string[]; // Word bank options
  correctSequence: string[]; // The sequential components of the translation
}

export interface SoundMatchQuestion extends BaseQuestion {
  type: 'SOUND_MATCH';
  pairs: { glyph: string; sound: string }[]; // Match phonetics to symbol
}

export type Question = MultipleChoiceQuestion | TapToTranslateQuestion | SoundMatchQuestion;

export interface FunFact {
  title: string;
  description: string;
  glyph: string;
  phonetic: string;
  meaning: string;
  mnemonic?: string; // Funny mnemonic trick to easily memorize it
}

export interface LessonNode {
  id: string;
  title: string;
  subtitle: string;
  category: 'birds' | 'sounds' | 'numbers' | 'royalty' | 'nature' | 'household';
  icon: string; // Lucide icon identifier
  funFacts: FunFact[];
  questions: Question[];
  xpReward: number;
}

export interface UserStats {
  streakDays: number;
  xpPoints: number;
  hearts: number;
  maxHearts: number;
  unlockedNodes: string[]; // IDs of unlocked lesson nodes
  completedNodes: string[]; // IDs of completed nodes
  lastActiveDate: string | null; // ISO string for streak verification
}
