/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { sounds } from '../utils/audio';

interface GreetingScreenProps {
  onStart: () => void;
}

export default function GreetingScreen({ onStart }: GreetingScreenProps) {
  const handleStartClick = () => {
    sounds.playClick();
    onStart();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative p-6 select-none bg-neutral-950">
      {/* Background soft red atmospheric glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[450px] h-[350px] bg-rose-950/20 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-sm w-full flex flex-col items-center text-center z-10" id="greeting-panel">
        
        {/* Animated Headline */}
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-3xl sm:text-4xl font-serif text-neutral-100 tracking-wide leading-tight mb-2"
        >
          It's Your Special Day <span className="inline-block animate-bounce">🫵🌸</span>
        </motion.h1>

        {/* Flashing love subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center gap-1.5 text-xs font-mono tracking-[0.2em] text-rose-500/80 uppercase mb-10"
        >
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
          A celebration of you
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
        </motion.div>

        {/* Circular Mascot Avatar - Cute Panda Hugging Heart */}
        <motion.div
          initial={{ scale: 0.82, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', damping: 15 }}
          className="relative w-36 h-36 rounded-full border border-rose-500/20 bg-neutral-900 shadow-[0_15px_35px_rgba(244,63,94,0.15)] flex items-center justify-center p-2 mb-10"
          id="mascot-frame"
        >
          <div className="absolute inset-0.5 rounded-full border border-dashed border-rose-500/10 animate-[spin_80s_linear_infinite]" />
          
          {/* Custom chibi mascot vector */}
          <svg viewBox="0 0 120 120" className="w-full h-full">
            {/* Bear Ears */}
            <circle cx="34" cy="36" r="13" fill="#171717" />
            <circle cx="86" cy="36" r="13" fill="#171717" />
            <circle cx="34" cy="36" r="7" fill="#FF8A80" opacity="0.4" />
            <circle cx="86" cy="36" r="7" fill="#FF8A80" opacity="0.4" />

            {/* Bear Head Body */}
            <ellipse cx="60" cy="65" rx="38" ry="34" fill="#fafafa" stroke="#171717" strokeWidth="1.5" />

            {/* Blushing Eyes */}
            <ellipse cx="45" cy="62" rx="11" ry="8" transform="rotate(-10 45 62)" fill="#171717" />
            <ellipse cx="75" cy="62" rx="11" ry="8" transform="rotate(10 75 62)" fill="#171717" />
            
            {/* White pupils */}
            <circle cx="47" cy="61" r="3.5" fill="#ffffff" />
            <circle cx="45.5" cy="59.5" r="1" fill="#ffffff" />
            <circle cx="73" cy="61" r="3.5" fill="#ffffff" />
            <circle cx="71.5" cy="59.5" r="1" fill="#ffffff" />

            {/* Rosy Cheeks */}
            <circle cx="30" cy="72" r="6" fill="#FF8A80" opacity="0.8" />
            <circle cx="90" cy="72" r="6" fill="#FF8A80" opacity="0.8" />

            {/* Mouth */}
            <polygon points="57,69 63,69 60,72" fill="#171717" />
            <path d="M 57,74 Q 60,76 63,74" fill="transparent" stroke="#171717" strokeWidth="1.2" strokeLinecap="round" />

            {/* Huge glowing red heart hugged by arms */}
            <path
              d="M 60,94 C 60,94 40,78 40,68 C 40,60 48,56 54,61 C 56,63 58,66 60,68 C 62,66 64,63 66,61 C 72,56 80,60 80,68 C 80,78 60,94 60,94 Z"
              fill="#FF1744"
              stroke="#171717"
              strokeWidth="1.2"
              className="animate-pulse"
              style={{ transformOrigin: '60px 75px', animationDuration: '1.2s' }}
            />

            {/* Arms hugging heart */}
            <ellipse cx="38" cy="80" rx="8" ry="6" fill="#fafafa" stroke="#171717" strokeWidth="1" transform="rotate(25 38 80)" />
            <ellipse cx="82" cy="80" rx="8" ry="6" fill="#fafafa" stroke="#171717" strokeWidth="1" transform="rotate(-25 82 80)" />
          </svg>
        </motion.div>

        {/* I made something special details */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-neutral-400 font-sans text-sm tracking-wide leading-relaxed mb-10 max-w-[280px]"
        >
          I made something custom and incredibly special for you...
        </motion.p>

        {/* Start button Pill capsule */}
        <motion.button
          onClick={handleStartClick}
          whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(244,63,94,0.3)' }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          id="greeting-start-button"
          className="px-10 py-3.5 bg-gradient-to-r from-rose-600 to-pink-500 rounded-full text-sm font-sans font-semibold tracking-wider text-white shadow-lg cursor-pointer flex items-center gap-2 border border-rose-500/20 uppercase transition-all"
        >
          START 👀
        </motion.button>
      </div>
    </div>
  );
}
