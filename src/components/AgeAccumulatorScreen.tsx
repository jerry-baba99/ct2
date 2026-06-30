/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Clock, Heart } from 'lucide-react';
import { sounds } from '../utils/audio';

interface AgeAccumulatorScreenProps {
  onNext: () => void;
  targetAge?: number;
}

export default function AgeAccumulatorScreen({ onNext }: AgeAccumulatorScreenProps) {
  const targetDate = new Date('2026-07-18T00:00:00');
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isValid: false
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - Date.now();
      
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isValid: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds, isValid: true });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative p-6 select-none bg-neutral-950">
      {/* Background soft red/rose glow illumination */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[455px] h-[355px] bg-rose-950/20 rounded-full blur-[135px] pointer-events-none" />

      <div className="max-w-md w-full flex flex-col items-center text-center z-10" id="countdown-panel">
        
        {/* Animated celebration mascot character bear */}
        <motion.div
          animate={{
            y: [-5, 5, -5],
            scaleY: [1.03, 0.97, 1.03],
            rotate: [-1.5, 1.5, -1.5]
          }}
          transition={{
            duration: 2,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
          className="w-28 h-28 mb-6 mt-2 filter drop-shadow-[0_12px_25px_rgba(255,255,255,0.04)] animate-[pulse_3s_infinite]"
          id="mascot-character-illustration"
        >
          {/* Vector Bear holding a heart balloon */}
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Bear Ears */}
            <circle cx="28" cy="30" r="12" fill="#d7ccc8" stroke="#171717" strokeWidth="1.2" />
            <circle cx="72" cy="30" r="12" fill="#d7ccc8" stroke="#171717" strokeWidth="1.2" />
            <circle cx="28" cy="30" r="6" fill="#ffcdd2" />
            <circle cx="72" cy="30" r="6" fill="#ffcdd2" />

            {/* Bear Head Rounded Body */}
            <circle cx="50" cy="54" r="32" fill="#efebe9" stroke="#171717" strokeWidth="1.5" />

            {/* Blushing pink cheeks */}
            <ellipse cx="26" cy="62" rx="6" ry="4" fill="#ffab91" opacity="0.85" />
            <ellipse cx="74" cy="62" rx="6" ry="4" fill="#ffab91" opacity="0.85" />

            {/* Eyes */}
            <circle cx="38" cy="50" r="3.5" fill="#2d2d2d" />
            <circle cx="62" cy="50" r="3.5" fill="#2d2d2d" />

            {/* Snout with small smiling mouth */}
            <ellipse cx="50" cy="58" rx="7.5" ry="5.5" fill="#ffffff" />
            <polygon points="48,56 52,56 50,59" fill="#171717" />
            <path d="M 47,61 Q 50,63 53,61" fill="transparent" stroke="#171717" strokeWidth="1.2" strokeLinecap="round" />

            {/* Heart Balloon string held in hand */}
            <path d="M 80,68 C 76,73 70,75 70,82" fill="transparent" stroke="#171717" strokeWidth="1" />
            
            {/* Balloon */}
            <path
              d="M 80,48 C 80,48 68,36 68,28 C 68,22 74,18 78,22 C 80,24 80,26 82,28 C 84,26 84,24 86,22 C 90,18 96,22 96,28 C 96,36 80,48 80,48 Z"
              fill="#E11D48"
              stroke="#171717"
              strokeWidth="1"
            />

            {/* Bear hands */}
            <ellipse cx="18" cy="66" rx="6.5" ry="4.5" fill="#efebe9" stroke="#171717" strokeWidth="1.2" transform="rotate(20 18 66)" />
            <ellipse cx="82" cy="66" rx="6.5" ry="4.5" fill="#efebe9" stroke="#171717" strokeWidth="1.2" transform="rotate(-20 82 66)" />
          </svg>
        </motion.div>

        {/* Beautiful cursive handwritten titles */}
        <h2 className="text-3xl sm:text-4xl font-serif text-rose-400 font-bold tracking-wide mb-1 flex items-center justify-center gap-2">
          <span>The Birthday Countdown</span>
          <span className="inline-block animate-bounce">🎂</span>
        </h2>

        <p className="text-xl font-sans tracking-[0.1em] text-neutral-400 mb-6 flex items-center justify-center gap-2">
          <Calendar className="w-5 h-5 text-rose-500/80" />
          <span>July 18, 2026</span>
        </p>

        {/* Live Countdown Clock grid */}
        <div className="grid grid-cols-4 gap-2.5 w-full bg-neutral-900/35 border border-neutral-900/80 p-5 rounded-2xl backdrop-blur-xl mb-10" id="countdown-grid">
          
          {/* Days */}
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-mono font-bold text-neutral-50 tracking-tight">
              {timeLeft.days}
            </span>
            <span className="text-xs uppercase tracking-widest font-sans font-medium text-neutral-500 mt-2">
              Days
            </span>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-mono font-bold text-neutral-50 tracking-tight">
              {timeLeft.hours}
            </span>
            <span className="text-xs uppercase tracking-widest font-sans font-medium text-neutral-500 mt-2">
              Hours
            </span>
          </div>

          {/* Minutes */}
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-mono font-bold text-neutral-50 tracking-tight">
              {timeLeft.minutes}
            </span>
            <span className="text-xs uppercase tracking-widest font-sans font-medium text-neutral-500 mt-2">
              Mins
            </span>
          </div>

          {/* Seconds */}
          <div className="flex flex-col items-center">
            <span className="text-3xl sm:text-4xl font-mono font-bold text-rose-400 tracking-tight animate-pulse">
              {timeLeft.seconds}
            </span>
            <span className="text-xs uppercase tracking-widest font-sans font-medium text-neutral-500 mt-2">
              Secs
            </span>
          </div>

        </div>

        {/* Custom greeting subtitle */}
        <div className="flex items-center gap-2 text-base font-sans italic text-rose-400 bg-rose-500/5 border border-rose-500/10 py-2.5 px-6 rounded-full mb-10 shadow-sm" id="anticipation-badge">
          <Sparkles className="w-4 h-4 text-rose-400 animate-spin" />
          <span>Counting down to your beautiful 23rd birthday... ✨</span>
        </div>

        {/* Navigation Action to Memories slider */}
        <div className="h-14 flex items-center justify-center">
          <motion.button
            onClick={() => {
              sounds.playClick();
              onNext();
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(244,63,94,0.3)' }}
            whileTap={{ scale: 0.95 }}
            id="countdown-next-button"
            className="px-10 py-3 bg-gradient-to-r from-rose-600 to-pink-500 rounded-full font-sans font-bold text-sm tracking-widest text-white shadow-md cursor-pointer uppercase flex items-center gap-2 border border-rose-500/10"
          >
            SEE MEMORIES 🥂
          </motion.button>
        </div>

      </div>
    </div>
  );
}
