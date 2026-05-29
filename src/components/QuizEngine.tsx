import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle2, XCircle, Heart, Star, Sparkles, HelpCircle, Trophy } from 'lucide-react';
import { LessonNode, Question } from '../types';
import { playSuccessSound, playFailureSound, playButtonSound } from '../utils/audio';

interface QuizEngineProps {
  lesson: LessonNode;
  hearts: number;
  onDeductHeart: () => void;
  onComplete: (gainedXp: number) => void;
  onQuit: () => void;
  isSoundEnabled: boolean;
}

export default function QuizEngine({ lesson, hearts, onDeductHeart, onComplete, onQuit, isSoundEnabled }: QuizEngineProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  
  // States for Tap to Translate
  const [tapPool, setTapPool] = useState<string[]>([]);
  const [tapSelected, setTapSelected] = useState<string[]>([]);
  
  // States for Sound Match
  const [selectedGlyphIndex, setSelectedGlyphIndex] = useState<number | null>(null);
  const [selectedSoundIndex, setSelectedSoundIndex] = useState<number | null>(null);
  const [glyphOrder, setGlyphOrder] = useState<string[]>([]);
  const [soundOrder, setSoundOrder] = useState<string[]>([]);
  const [soundMatches, setSoundMatches] = useState<{ [glyph: string]: string }>({});

  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  // To track wrong attempts for the current question
  const [hasAttempted, setHasAttempted] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const question = lesson.questions[currentIdx];

  // Initialize helper pools when question changes
  useEffect(() => {
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setHasAttempted(false);
    setShowHint(false);

    if (!question) return;

    if (question.type === 'TAP_TO_TRANSLATE') {
      setTapPool([...question.optionsPool]);
      setTapSelected([]);
    }

    if (question.type === 'SOUND_MATCH' && question.pairs) {
      // Shuffle glyphs and sounds separately to make it challenging
      const glyphs = question.pairs.map(p => p.glyph).sort(() => Math.random() - 0.5);
      const sounds = question.pairs.map(p => p.sound).sort(() => Math.random() - 0.5);
      setGlyphOrder(glyphs);
      setSoundOrder(sounds);
      setSoundMatches({});
      setSelectedGlyphIndex(null);
      setSelectedSoundIndex(null);
    }
  }, [currentIdx, question]);

  // Handle subcomponents logic
  // Click on a word bank item (pool)
  const handleTapPoolItem = (word: string) => {
    if (isAnswered) return;
    if (isSoundEnabled) playButtonSound();
    setTapSelected(prev => [...prev, word]);
    setTapPool(prev => prev.filter(w => w !== word));
  };

  // Remove a selected word item
  const handleTapSelectedItem = (word: string) => {
    if (isAnswered) return;
    if (isSoundEnabled) playButtonSound();
    setTapPool(prev => [...prev, word]);
    setTapSelected(prev => prev.filter(w => w !== word));
  };

  // Sound Matching logic
  const handleMatchSelect = (type: 'glyph' | 'sound', index: number, value: string) => {
    if (isAnswered) return;
    if (isSoundEnabled) playButtonSound();

    if (type === 'glyph') {
      // If we clicked a glyph that is already matched, unmatch it first
      const currentMatchedSound = soundMatches[value];
      if (currentMatchedSound) {
        const newMatches = { ...soundMatches };
        delete newMatches[value];
        setSoundMatches(newMatches);
      }
      setSelectedGlyphIndex(index);
    } else {
      setSelectedSoundIndex(index);
    }
  };

  // Link selected glyph and sound
  useEffect(() => {
    if (selectedGlyphIndex !== null && selectedSoundIndex !== null) {
      const selectedGlyph = glyphOrder[selectedGlyphIndex];
      const selectedSound = soundOrder[selectedSoundIndex];

      // Create or update match
      setSoundMatches(prev => ({
        ...prev,
        [selectedGlyph]: selectedSound
      }));

      // Reset selection
      setSelectedGlyphIndex(null);
      setSelectedSoundIndex(null);
    }
  }, [selectedGlyphIndex, selectedSoundIndex, glyphOrder, soundOrder]);

  const handleCheckAnswer = () => {
    if (isAnswered) return;
    if (hearts <= 0) return;

    let correct = false;

    if (question.type === 'MULTIPLE_CHOICE') {
      correct = selectedOption === question.correctAnswer;
    } else if (question.type === 'TAP_TO_TRANSLATE') {
      // Compare sequences
      const correctSeq = question.correctSequence;
      correct =
        tapSelected.length === correctSeq.length &&
        tapSelected.every((val, idx) => val.trim().toLowerCase() === correctSeq[idx].trim().toLowerCase());
    } else if (question.type === 'SOUND_MATCH') {
      // Validate all pairs match question.pairs
      const targetMap: { [glyph: string]: string } = {};
      question.pairs.forEach(p => {
        targetMap[p.glyph] = p.sound;
      });

      // Check if all glyphs are matched correctly
      correct = question.pairs.every(p => soundMatches[p.glyph] === p.sound);
    }

    setIsCorrect(correct);
    setIsAnswered(true);

    if (!correct) {
      onDeductHeart();
      if (isSoundEnabled) {
        playFailureSound();
      }
    } else {
      if (isSoundEnabled) {
        playSuccessSound();
      }
    }
  };

  const handleNext = () => {
    if (isSoundEnabled) playButtonSound();
    if (currentIdx < lesson.questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      // Completed last question!
      // Deliver complete lesson rewards
      onComplete(lesson.xpReward);
    }
  };

  // Percentage Progress
  const progressPercent = Math.round(((currentIdx) / lesson.questions.length) * 100);

  return (
    <div className="min-h-[calc(100vh-70px)] bg-[#FDFBF7] flex flex-col justify-between py-6 px-4">
      <div className="max-w-xl w-full mx-auto flex-1 flex flex-col">
        {/* Quiz Header & Control */}
        <div id="quiz-header" className="flex items-center gap-4 mb-6">
          <button
            id="quit-quiz-btn"
            onClick={() => {
              if (window.confirm('Do you really want to quit this quiz? You will lose unsaved progress.')) {
                onQuit();
              }
            }}
            className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Duolingo Progress Bar */}
          <div className="flex-1 h-3 bg-stone-200 rounded-full overflow-hidden border border-stone-300">
            <motion.div
              id="quiz-progress-bar"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-gradient-to-r from-[#103064] to-[#C5A02B]"
            />
          </div>

          <div className="text-xs font-bold text-[#103064] font-mono whitespace-nowrap">
            {currentIdx + 1} / {lesson.questions.length}
          </div>
        </div>

        {/* Live Question instructions Card */}
        <div id="question-card" className="flex-1 flex flex-col justify-center py-4">
          <span className="text-[10px] uppercase font-bold text-[#C5A02B] tracking-widest mb-1.5 inline-block">
            {question.type.replace(/_/g, ' ')} QUESTION
          </span>
          <h2 className="text-lg md:text-xl font-serif font-bold text-stone-800 mb-6">
            {question.instructions}
          </h2>

          {/* Standard Glyph Display if relevant (except for sound matches / multiple choices sometimes) */}
          {question.glyphSymbol && question.type !== 'SOUND_MATCH' && (
            <motion.div
              key={question.glyphSymbol}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mx-auto mb-8 w-24 h-24 rounded-2xl bg-[#FFFDF7] border-2 border-[#EADFC9] shadow-md flex items-center justify-center"
            >
              <span className="text-4xl text-stone-800 select-none font-serif">{question.glyphSymbol}</span>
            </motion.div>
          )}

          {/* Interactive Scribe Hint Memorization Box */}
          {(() => {
            const getActiveMnemonics = () => {
              if (question.type === 'SOUND_MATCH') {
                return lesson.funFacts
                  .filter(f => f.mnemonic)
                  .map(f => ({ glyph: f.glyph, sound: f.phonetic, mnemonic: f.mnemonic! }));
              }
              
              const matchedFact = lesson.funFacts.find(f => {
                if (!f.glyph) return false;
                const q = question as any;
                return (
                  (q.glyphSymbol && q.glyphSymbol.includes(f.glyph)) ||
                  (q.instructions && q.instructions.includes(f.glyph)) ||
                  (q.correctAnswer && q.correctAnswer.includes(f.glyph)) ||
                  (q.optionsPool && Array.isArray(q.optionsPool) && q.optionsPool.some((opt: string) => opt.includes(f.glyph)))
                );
              });

              if (matchedFact && matchedFact.mnemonic) {
                return [{ glyph: matchedFact.glyph, sound: matchedFact.phonetic, mnemonic: matchedFact.mnemonic }];
              }

              const firstWithMnemonic = lesson.funFacts.find(f => f.mnemonic);
              if (firstWithMnemonic && firstWithMnemonic.mnemonic) {
                return [{ glyph: firstWithMnemonic.glyph, sound: firstWithMnemonic.phonetic, mnemonic: firstWithMnemonic.mnemonic }];
              }

              return [];
            };

            const activeMnemonics = getActiveMnemonics();
            if (activeMnemonics.length === 0) return null;

            return (
              <div className="mb-6 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (isSoundEnabled) playButtonSound();
                    setShowHint(prev => !prev);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border shadow-xs ${
                    showHint 
                      ? 'bg-[#C5A02B]/10 border-[#C5A02B] text-[#C5A02B]' 
                      : 'bg-[#FFFDF7] border-[#EADFC9] text-stone-500 hover:text-[#C5A02B] hover:border-[#C5A02B]/40 hover:bg-amber-50/50'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 fill-current" />
                  {showHint ? 'Hide Scribe Memory Tip' : "Stuck? Get a Scribe's Memory Joke!"}
                </button>

                <AnimatePresence>
                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 w-full max-w-sm bg-[#FFFDF7] border border-[#C5A02B]/30 rounded-2xl p-4 shadow-sm overflow-hidden"
                    >
                      <p className="text-[9px] uppercase font-bold text-[#C5A02B] tracking-widest text-center mb-1.5 font-serif">
                        💡 Funny Scribe Memory Hook
                      </p>
                      <div className="space-y-2.5">
                        {activeMnemonics.map((m, mIdx) => (
                          <div key={mIdx} className="text-xs text-stone-700 leading-relaxed text-center">
                            <span className="font-serif font-bold text-sm bg-[#FFFDF7] border border-[#EADFC9] rounded-lg px-2 py-0.5 mr-1.5 inline-block shadow-2xs">
                              {m.glyph}
                            </span>
                            <span className="italic font-medium">"{m.mnemonic}"</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })()}

          {/* MULTIPLE CHOICE LAYOUT */}
          {question.type === 'MULTIPLE_CHOICE' && (
            <div id="multiple-choice-pool" className="grid grid-cols-1 gap-3">
              {question.options.map((option, idx) => {
                const isSelected = selectedOption === option;
                return (
                  <button
                    key={idx}
                    disabled={isAnswered}
                    onClick={() => {
                      if (isSoundEnabled) playButtonSound();
                      setSelectedOption(option);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 relative group flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-[#103064]/5 border-[#103064] text-[#103064] font-bold ring-2 ring-[#103064]/10'
                        : 'bg-[#FFFDF7] border-[#EADFC9] text-stone-700 hover:border-[#103064]/40 hover:bg-[#FDFBF7]'
                    } ${isAnswered ? 'opacity-80' : ''}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center font-mono text-xs font-bold ${
                        isSelected ? 'bg-[#103064] border-[#103064] text-white' : 'border-[#EADFC9] text-stone-400 group-hover:border-[#103064]/40'
                      }`}>
                        {idx + 1}
                      </span>
                      <span className="text-sm md:text-base font-medium">{option}</span>
                    </div>

                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      isSelected ? 'border-[#103064] bg-[#103064]' : 'border-stone-200'
                    }`}>
                      {isSelected && <span className="w-2 h-2 rounded-full bg-[#F1C40F]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* TAP TO TRANSLATE LAYOUT */}
          {question.type === 'TAP_TO_TRANSLATE' && (
            <div id="tap-to-translate-layout" className="flex flex-col gap-6">
              {/* Target Translation Area */}
              <div className="min-h-[100px] border-b-2 border-dashed border-[#EADFC9] rounded-2xl bg-stone-50/50 p-4 flex flex-wrap gap-2 items-center justify-center relative">
                {tapSelected.length === 0 && (
                  <span className="text-stone-400 text-xs font-serif italic absolute">
                    Tap the word blocks in order to translate
                  </span>
                )}
                <AnimatePresence>
                  {tapSelected.map((word, idx) => (
                    <motion.button
                      key={word}
                      layoutId={`word-${word}`}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      disabled={isAnswered}
                      onClick={() => handleTapSelectedItem(word)}
                      className="bg-[#103064] shadow border border-[#103064] hover:bg-[#1A3D73] text-white px-3 py-2 rounded-xl text-sm font-semibold flex items-center gap-1 cursor-pointer transition-all active:scale-95"
                    >
                      {word}
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>

              {/* Word bank pool */}
              <div className="bg-[#F5EFEB]/40 p-4 rounded-2xl border border-[#EADFC9]">
                <div className="flex flex-wrap gap-2.5 justify-center">
                  {tapPool.map((word) => (
                    <motion.button
                      key={word}
                      layoutId={`word-${word}`}
                      disabled={isAnswered}
                      onClick={() => handleTapPoolItem(word)}
                      className="bg-[#FFFDF7] hover:bg-[#FFFDF7]/90 active:scale-95 shadow-sm border-2 border-[#EADFC9] hover:border-stone-400 text-[#103064] text-sm px-4 py-2.5 rounded-xl font-bold cursor-pointer transition-all disabled:opacity-40"
                    >
                      {word}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SOUND MATCH LAYOUT */}
          {question.type === 'SOUND_MATCH' && (
            <div id="sound-matching-layout" className="flex flex-col gap-6">
              <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                {/* Glyphs Column */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-xs font-bold text-[#103064] tracking-wider uppercase mb-1 font-serif text-center">
                    Hieroglyph
                  </h3>
                  {glyphOrder.map((glyph, index) => {
                    const isSelected = selectedGlyphIndex === index;
                    const match = soundMatches[glyph];
                    return (
                      <button
                        key={`glyph-${glyph}`}
                        disabled={isAnswered}
                        onClick={() => handleMatchSelect('glyph', index, glyph)}
                        className={`p-3.5 rounded-xl border-2 font-serif text-2xl text-center select-none cursor-pointer transition-all duration-200 relative ${
                          match
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-bold'
                            : isSelected
                            ? 'bg-[#C5A02B]/10 border-[#C5A02B] text-[#103064] ring-2 ring-[#C5A02B]/10'
                            : 'bg-[#FFFDF7] border-[#EADFC9] text-stone-700 hover:border-[#103064]/40'
                        }`}
                      >
                        {glyph}
                        {match && (
                          <span className="absolute right-2 top-2 w-2.5 h-2.5 rounded-full bg-emerald-500" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Sounds Column */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-xs font-bold text-[#103064] tracking-wider uppercase mb-1 font-serif text-center">
                    Phonetic / Sound
                  </h3>
                  {soundOrder.map((sound, index) => {
                    const isSelected = selectedSoundIndex === index;
                    // Check if this sound has been matched with any glyph
                    const matchedGlyph = Object.keys(soundMatches).find(g => soundMatches[g] === sound);
                    return (
                      <button
                        key={`sound-${sound}`}
                        disabled={isAnswered}
                        onClick={() => handleMatchSelect('sound', index, sound)}
                        className={`p-3.5 rounded-xl border-2 text-sm text-center font-mono font-bold cursor-pointer transition-all duration-200 relative ${
                          matchedGlyph
                            ? 'bg-emerald-50 border-emerald-300 text-[#103064]'
                            : isSelected
                            ? 'bg-[#103064]/10 border-[#103064] text-[#103064] ring-2 ring-[#103064]/15'
                            : 'bg-[#FFFDF7] border-[#EADFC9] text-stone-600 hover:border-[#103064]/40'
                        }`}
                      >
                        {sound}
                        {matchedGlyph && (
                          <span className="absolute left-2 top-2 text-[8px] px-1 bg-[#103064] text-white rounded font-serif">
                            {matchedGlyph}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guide prompt */}
              <div className="text-center">
                <p className="text-xs text-stone-400 font-serif italic">
                  Select a Hieroglyph first, then tap its matching phonetic sound.
                </p>
                {/* Active connection preview */}
                {selectedGlyphIndex !== null && (
                  <p className="text-xs text-[#C5A02B] font-bold mt-1">
                    Linking "{glyphOrder[selectedGlyphIndex]}" to your next sound tap...
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER ACTION AREA (Checks or results status slides up) */}
      <div id="quiz-footer" className="border-t-2 border-[#EADFC9] bg-[#FDFBF7] py-6 px-4 -mx-4 -mb-6 relative transition-all duration-300">
        <div className="max-w-xl mx-auto flex flex-col gap-4">
          <AnimatePresence mode="wait">
            {!isAnswered ? (
              <div className="flex items-center justify-between gap-4">
                <button
                  id="submit-check-btn"
                  disabled={
                    (question.type === 'MULTIPLE_CHOICE' && !selectedOption) ||
                    (question.type === 'TAP_TO_TRANSLATE' && tapSelected.length === 0) ||
                    (question.type === 'SOUND_MATCH' && Object.keys(soundMatches).length < question.pairs.length)
                  }
                  onClick={handleCheckAnswer}
                  className="w-full bg-[#103064] hover:bg-[#1A3D73] disabled:bg-stone-200 disabled:text-stone-400 disabled:border-stone-200 text-white py-3.5 rounded-2xl text-sm font-bold shadow-md border-b-4 border-[#071937] hover:translate-y-[1px] hover:border-b-2 disabled:translate-y-0 transition-all uppercase tracking-wider disabled:cursor-not-allowed cursor-pointer"
                >
                  Check Answer
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className={`p-4 rounded-3xl border-2 flex flex-col gap-4 shadow-lg ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-rose-50 border-rose-300 text-rose-800'
                }`}
              >
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                  ) : (
                    <XCircle className="w-8 h-8 text-rose-600 shrink-0" />
                  )}

                  <div className="flex-1">
                    <h3 className="font-serif font-bold text-base md:text-lg">
                      {isCorrect ? 'Wonderful Job! Great Scribe' : 'Incorrect Transliteration.'}
                    </h3>
                    <p className="text-xs md:text-sm text-stone-600 mt-1">
                      {isCorrect
                        ? question.explanation || 'You have translated this phrase perfectly.'
                        : `Correct interpretation: "${question.correctAnswer}".`}
                    </p>
                    {/* Display extra helpful notes if incorrect */}
                    {!isCorrect && question.explanation && (
                      <p className="text-[11px] italic text-[#C5A02B] font-serif mt-1">
                        Scribe's Tip: {question.explanation}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  id="continue-quiz-btn"
                  onClick={handleNext}
                  className={`w-full py-3 rounded-2xl text-sm font-bold shadow transition-all border-b-4 uppercase tracking-wider cursor-pointer ${
                    isCorrect
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-800'
                      : 'bg-rose-600 hover:bg-rose-700 text-white border-rose-800'
                  }`}
                >
                  {currentIdx === lesson.questions.length - 1 ? 'Finish Lesson' : 'Continue'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
