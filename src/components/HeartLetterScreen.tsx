/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, RefreshCw, Sparkles, Mail, Eye } from 'lucide-react';
import { sounds } from '../utils/audio';
import ConfettiCanvas from './ConfettiCanvas';

interface HeartLetterScreenProps {
  onRestart: () => void;
}

export default function HeartLetterScreen({ onRestart }: HeartLetterScreenProps) {
  const [phase, setPhase] = useState<'intro' | 'opening' | 'open'>('intro');
  const [typedText, setTypedText] = useState<string>('');
  const [completeTyped, setCompleteTyped] = useState<boolean>(false);
  const [celebrating, setCelebrating] = useState<boolean>(false);

  const fullLetterText = 
    `Happy Birthday, Love ❤️\n\n` +
    `You are the most beautiful part of my life, and I'm so lucky to have you. ` +
    `Your smile makes my days better, and your presence makes everything feel special. ` +
    `I hope your 23rd birthday is filled with happiness, love, and endless smiles.\n\n` +
    `Always stay happy — because your happiness means a lot to me. 🎉💖`;

  // Heart Tap Event
  const handleHeartTap = () => {
    sounds.playOpenLetter();
    setPhase('opening');
    
    // Transition loader for 2 seconds
    setTimeout(() => {
      setPhase('open');
    }, 2000);
  };

  // Typing Effect Loop
  useEffect(() => {
    if (phase !== 'open') return;

    let index = 0;
    const intervalTime = 30; // ms per keypress
    setTypedText('');
    setCompleteTyped(false);

    const timer = setInterval(() => {
      setTypedText(prev => prev + fullLetterText.charAt(index));
      index++;
      
      // play occasional soft typing tick or let it slide quietly
      if (index % 5 === 0) {
        sounds.playTick();
      }

      if (index >= fullLetterText.length) {
        clearInterval(timer);
        setCompleteTyped(true);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [phase]);

  // Immediate text full presentation
  const handleSkipTyping = () => {
    sounds.playClick();
    setTypedText(fullLetterText);
    setCompleteTyped(true);
  };

  // Sparkle Burst Trigger and Sound play
  const triggerCelebration = () => {
    sounds.playSuccess();
    setCelebrating(true);
    // Auto reset celebrate flag after 6s so she can click again and spawn more confetti!
    setTimeout(() => setCelebrating(false), 5000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative p-4 select-none bg-neutral-950">
      
      {/* Confetti canvas overlay linked to state */}
      <ConfettiCanvas active={celebrating} />

      {/* Atmospheric romantic deep burgundy background light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[350px] bg-rose-950/20 rounded-full blur-[140px] pointer-events-none" />

      {/* PHASE 1: HEART INTRO SCREEN */}
      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <motion.div
            key="intro-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="text-center z-10 max-w-sm flex flex-col items-center"
            id="intro-gate-card"
          >
            {/* Soft pulsing mail vector layout */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="text-rose-500/30 mb-8"
            >
              <Mail className="w-20 h-20 stroke-[1]" />
            </motion.div>

            {/* Introductory text title */}
            <h2 className="text-2xl sm:text-3xl font-serif text-neutral-100 font-medium tracking-wide leading-snug mb-3">
              A Letter, Just For You
            </h2>
            
            <p className="text-xs font-mono tracking-[0.2em] text-neutral-500 uppercase mb-12">
              Tap the heart to reveal your message...
            </p>

            {/* Glowing Pulsing Heart Trigger Button */}
            <motion.button
              onClick={handleHeartTap}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.88 }}
              className="w-24 h-24 rounded-full bg-rose-500/10 hover:bg-rose-500/20 active:bg-rose-500/30 border border-rose-500/30 text-rose-500 shadow-[0_0_25px_rgba(244,63,94,0.2)] flex flex-col items-center justify-center cursor-pointer relative"
              id="heart-trigger"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Heart className="w-9 h-9 fill-rose-500 text-rose-500" />
              </motion.div>
              <span className="text-[9px] font-mono font-semibold uppercase tracking-widest mt-2">
                TAP TO OPEN
              </span>
            </motion.button>
          </motion.div>
        )}

        {/* PHASE 2: OPENING LOADER TRANSITION STATE */}
        {phase === 'opening' && (
          <motion.div
            key="opening-loader"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="text-center z-10 flex flex-col items-center"
            id="opening-loader-card"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 border-2 border-dashed border-rose-500 border-t-transparent rounded-full mb-6"
            />
            
            <motion.h3
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-sm font-mono tracking-[0.3em] text-rose-400 font-bold uppercase"
            >
              OPENING LETTER...
            </motion.h3>
          </motion.div>
        )}

        {/* PHASE 3: THE HEARTFELT TYPED LETTER DRAWER */}
        {phase === 'open' && (
          <motion.div
            key="letter-card"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, type: 'spring', damping: 18 }}
            className="w-full max-w-sm rounded-2xl bg-neutral-950/80 border border-neutral-900/80 p-8 shadow-[0_30px_70px_rgba(0,0,0,0.85)] backdrop-blur-2xl relative z-10 flex flex-col"
            id="open-letter-panel"
          >
            {/* Top decorative romantic seal */}
            <div className="flex justify-between items-center border-b border-neutral-900/80 pb-5 mb-6">
              <div className="flex flex-col">
                <h3 className="font-cinzel text-xs tracking-[0.25em] font-bold text-neutral-100 uppercase">
                  JUST FOR YOU
                </h3>
                <span className="text-[9px] font-mono italic text-neutral-500">
                  from my heart to yours
                </span>
              </div>
              <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
            </div>

            {/* Letter interactive content block */}
            <div className="min-h-[200px] text-neutral-300 font-serif text-sm leading-relaxed tracking-wide whitespace-pre-wrap select-text px-1" id="letter-body-area">
              {typedText}
              
              {/* Cursively flashing cursor caret */}
              {!completeTyped && (
                <span className="inline-block w-1.5 h-4 bg-rose-500/80 ml-0.5 animate-pulse" />
              )}
            </div>

            {/* Skip typing helper if in progress */}
            {!completeTyped && (
              <button
                onClick={handleSkipTyping}
                className="mt-6 text-[10px] font-mono font-medium text-neutral-500 hover:text-rose-400/80 self-end transition-colors flex items-center gap-1 cursor-pointer"
                id="skip-typewriter"
              >
                <Eye className="w-3.5 h-3.5" />
                Skip typing...
              </button>
            )}

            {/* Bottom Controls panel - Action Buttons appear once completed */}
            <div className="border-t border-neutral-900/80 mt-8 pt-7 flex justify-between gap-4">
              
              {/* CELEBRATE CONFETTI BUTTON */}
              <motion.button
                onClick={triggerCelebration}
                disabled={!completeTyped}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`py-3 px-6 h-11 rounded-full font-sans font-bold text-xs tracking-wider cursor-pointer shadow-md flex items-center justify-center gap-1.5 transition-all text-white border select-none ${
                  completeTyped
                    ? 'bg-gradient-to-r from-rose-600 to-pink-500 border-rose-500/10 hover:shadow-[0_0_15px_rgba(244,63,94,0.3)]'
                    : 'bg-neutral-900 border-neutral-800 text-neutral-600 opacity-40 cursor-not-allowed'
                }`}
                id="celebrate-btn"
              >
                <Sparkles className="w-3.5 h-3.5" />
                CELEBRATE 🎉
              </motion.button>

              {/* RESTART APP GATE LINK */}
              <motion.button
                onClick={() => {
                  sounds.playClick();
                  onRestart();
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="py-3 px-6 h-11 rounded-full font-sans font-bold text-xs tracking-wider hover:bg-neutral-900/40 border border-neutral-900 text-neutral-400 hover:text-neutral-200 cursor-pointer flex items-center justify-center gap-1.5 transition-all"
                id="restart-btn"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                RESTART 🔄
              </motion.button>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
