/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    // Increment progress dynamically over 3.6 seconds
    const totalDuration = 3600;
    const intervalTime = 40;
    const steps = totalDuration / intervalTime;
    const increment = 100 / steps;

    let currentProgress = 0;
    const timer = setInterval(() => {
      currentProgress += increment;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(timer);
        setTimeout(onComplete, 400); // Small pause for completeness feeling
      }
      setProgress(Math.min(100, Math.floor(currentProgress)));
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative p-4 select-none bg-neutral-950">
      {/* Upper subtle atmospheric light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-rose-950/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-xs w-full flex flex-col items-center text-center z-10" id="loading-container">
        
        {/* Animated Speech Bubble */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0.9, 1.1, 1], opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5, repeat: Infinity, repeatType: 'reverse', repeatDelay: 3 }}
          className="bg-rose-500 text-neutral-50 text-[11px] font-mono font-bold py-1 px-3.5 rounded-full relative mb-4 shadow-[0_4px_12px_rgba(244,63,94,0.3)]"
          id="speech-bubble"
        >
          Hmm
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-rose-500 rotate-45" />
        </motion.div>

        {/* Bouncing Handcrafted Vector Panda */}
        <motion.div
          animate={{
            y: [-8, 8, -8],
            scaleY: [1.02, 0.96, 1.02],
            scaleX: [0.98, 1.03, 0.98]
          }}
          transition={{
            duration: 1.8,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
          className="w-24 h-24 mb-10 drop-shadow-[0_10px_20px_rgba(255,255,255,0.05)]"
          id="panda-graphics"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Ears */}
            <circle cx="28" cy="28" r="11" fill="#171717" />
            <circle cx="72" cy="28" r="11" fill="#171717" />
            <circle cx="28" cy="28" r="5" fill="#2d2d2d" />
            <circle cx="72" cy="28" r="5" fill="#2d2d2d" />

            {/* Main Head Body */}
            <ellipse cx="50" cy="55" rx="34" ry="31" fill="#fafafa" stroke="#171717" strokeWidth="1.5" />

            {/* Cute Little Face Features */}
            {/* Eye Patches */}
            <ellipse cx="38" cy="54" rx="10" ry="8" transform="rotate(-15 38 54)" fill="#171717" />
            <ellipse cx="62" cy="54" rx="10" ry="8" transform="rotate(15 62 54)" fill="#171717" />

            {/* Shiny Eyes */}
            <circle cx="39" cy="53" r="3.5" fill="#ffffff" />
            <circle cx="37.5" cy="51.5" r="1.2" fill="#ffffff" />
            <circle cx="61" cy="53" r="3.5" fill="#ffffff" />
            <circle cx="59.5" cy="51.5" r="1.2" fill="#ffffff" />

            {/* Blushing Cheeks */}
            <ellipse cx="25" cy="62" rx="5" ry="3.5" fill="#FF8A80" opacity="0.7" />
            <ellipse cx="75" cy="62" rx="5" ry="3.5" fill="#FF8A80" opacity="0.7" />

            {/* Nose and tiny mouth */}
            <polygon points="47,60 53,60 50,63" fill="#171717" />
            <path d="M 48,66 Q 50,68 52,66" fill="transparent" stroke="#171717" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M 45,65 Q 48,66 50,65" fill="transparent" stroke="#171717" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M 50,65 Q 52,66 55,65" fill="transparent" stroke="#171717" strokeWidth="1.2" strokeLinecap="round" />

            {/* Hands */}
            <path d="M 18,65 Q 12,71 19,77 Q 26,75 22,67" fill="#171717" />
            <path d="M 82,65 Q 88,71 81,77 Q 74,75 78,67" fill="#171717" />
          </svg>
        </motion.div>

        {/* Loading details */}
        <p className="text-sm font-sans tracking-[0.1em] text-neutral-300 font-medium mb-3">
          Loading something special...
        </p>
        
        {/* Progress percent text */}
        <p className="text-xs font-mono text-rose-500 font-semibold mb-6">
          {progress}%
        </p>

        {/* Progress track */}
        <div className="w-full h-1.5 bg-neutral-900 border border-neutral-900 rounded-full overflow-hidden p-[1px]" id="progressbar-track">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-rose-600 via-pink-500 to-rose-400 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.6)]"
          />
        </div>

        {/* Pulse Heart Indicator Footer */}
        <motion.p
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[9px] font-mono tracking-[0.3em] text-neutral-600 font-medium mt-16 uppercase"
          id="loading-footer"
        >
          ♥ Just For You ♥
        </motion.p>
      </div>
    </div>
  );
}
