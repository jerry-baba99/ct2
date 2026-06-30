/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Delete, Key, HelpCircle, X } from 'lucide-react';
import { sounds } from '../utils/audio';

interface PasscodeScreenProps {
  onSuccess: () => void;
  passcode: string;
}

export default function PasscodeScreen({ onSuccess, passcode }: PasscodeScreenProps) {
  const [digits, setDigits] = useState<string>('');
  const [isError, setIsError] = useState<boolean>(false);
  const [isHintOpen, setIsHintOpen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Key sound and toggle
  const toggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    sounds.enabled = newState;
    sounds.playClick();
  };

  const handleKeyPress = useCallback((key: string) => {
    if (digits.length >= passcode.length && key !== 'backspace') return;

    if (key === 'backspace') {
      sounds.playClick();
      setDigits(prev => prev.slice(0, -1));
    } else {
      sounds.playClick();
      setDigits(prev => {
        const next = prev + key;
        // Verify code once complete
        if (next.length === passcode.length) {
          if (next === passcode) {
            setTimeout(() => {
              sounds.playSuccess();
              onSuccess();
            }, 300);
          } else {
            // Shake and error
            setTimeout(() => {
              setIsError(true);
              sounds.playError();
              if (navigator.vibrate) {
                navigator.vibrate([150, 50, 150]);
              }
              // reset digits after brief error pause
              setTimeout(() => {
                setDigits('');
                setIsError(false);
              }, 800);
            }, 150);
          }
        }
        return next;
      });
    }
  }, [digits, passcode, onSuccess]);

  // Support physical typing as well
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if inside modal or controls are focused
      if (isHintOpen) {
        if (e.key === 'Escape') setIsHintOpen(false);
        return;
      }
      if (e.key >= '0' && e.key <= '9') {
        handleKeyPress(e.key);
      } else if (e.key === 'Backspace') {
        handleKeyPress('backspace');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyPress, isHintOpen]);

  const keypadButtons = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative p-4 select-none">
      {/* Glow Effect in Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[350px] bg-red-950/20 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Lock Card */}
      <motion.div
        id="lock-card"
        initial={{ opacity: 0, y: 15, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-sm rounded-2xl bg-neutral-950/70 border border-neutral-900/85 backdrop-blur-2xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col items-center relative z-10"
      >
        {/* Clickable Profile/Globe Container */}
        <motion.button
          onClick={() => {
            setIsHintOpen(true);
            sounds.playClick();
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          id="hint-trigger-button"
          className="relative w-20 h-20 rounded-full border border-rose-500/30 overflow-hidden bg-neutral-900 flex items-center justify-center cursor-pointer mb-5 shadow-[0_0_15px_rgba(244,63,94,0.15)] group"
        >
          {/* Subtle spinning glow border */}
          <div className="absolute inset-0 rounded-full border border-dashed border-rose-500/50 animate-[spin_40s_linear_infinite]" />
          
          <img
            src="/1.jpg"
            alt="Hint Icon"
            className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-300 pointer-events-none"
            onError={(e) => {
              // Fallback to elegant lock layout if image is missing
              (e.target as HTMLElement).style.display = 'none';
              const parent = (e.target as HTMLElement).parentElement;
              if (parent) {
                const helper = parent.querySelector('.fallback-icon');
                if (helper) (helper as HTMLElement).classList.remove('hidden');
              }
            }}
          />

          <div className="fallback-icon hidden absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-900 to-rose-950 text-rose-500">
            <Key className="w-8 h-8 animate-pulse" />
          </div>
        </motion.button>

        {/* LOCKED status header with elegant Cinzel/Serif style */}
        <h2 className="text-xl font-cinzel tracking-[0.2em] font-medium text-neutral-100 uppercase mb-1">
          LOCKED
        </h2>
        
        <p className="text-[11px] text-neutral-500 tracking-wider mb-8 flex items-center gap-1.5 hover:text-rose-400/80 transition-colors cursor-pointer" onClick={() => setIsHintOpen(true)}>
          <HelpCircle className="w-3.5 h-3.5" />
          Hint: Click on picture to reveal passcode :)
        </p>

        {/* Secure entry subtitle banner */}
        <div className="w-full border-t border-neutral-900 pt-7 mb-6 text-center">
          <p className="text-[9px] font-mono tracking-[0.3em] text-rose-500/70 font-semibold uppercase">
            SECURE SYSTEM ENTRY
          </p>
        </div>

        {/* Dot Indicators */}
        <motion.div
          animate={isError ? { x: [-12, 12, -10, 10, -6, 6, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="flex justify-center gap-4.5 mb-10"
          id="dots-container"
        >
          {Array.from({ length: passcode.length }).map((_, index) => {
            const isFilled = index < digits.length;
            return (
              <span
                key={index}
                className={`w-3.5 h-3.5 rounded-full border transition-all duration-200 ${
                  isError
                    ? 'border-red-500 bg-red-600 shadow-[0_0_10px_rgba(239,68,68,0.5)]'
                    : isFilled
                    ? 'border-rose-500 bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.45)] scale-110'
                    : 'border-neutral-700 bg-neutral-900/30'
                }`}
              />
            );
          })}
        </motion.div>

        {/* Numeric Keyboard Grid */}
        <div className="grid grid-cols-3 gap-y-4 gap-x-5 w-full max-w-[280px]" id="pad-keyboard">
          {keypadButtons.map((btn) => (
            <motion.button
              key={btn}
              onClick={() => handleKeyPress(btn)}
              whileTap={{ scale: 0.90 }}
              className="w-16 h-16 rounded-full bg-neutral-950/40 hover:bg-neutral-900/50 active:bg-neutral-900 border border-neutral-900/60 hover:border-neutral-800/80 text-xl font-sans font-light text-neutral-300 flex items-center justify-center transition-all cursor-pointer shadow-sm"
            >
              {btn}
            </motion.button>
          ))}

          {/* Sound Toggle Button */}
          <motion.button
            onClick={toggleSound}
            whileTap={{ scale: 0.90 }}
            className={`w-16 h-16 rounded-full border text-xl flex items-center justify-center transition-all cursor-pointer shadow-sm ${
              soundEnabled
                ? 'bg-neutral-950/40 border-neutral-900 hover:bg-neutral-900/40 text-neutral-400'
                : 'bg-neutral-900/50 border-rose-500/20 text-rose-400'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5 text-rose-400" />}
          </motion.button>

          {/* Key 0 */}
          <motion.button
            onClick={() => handleKeyPress('0')}
            whileTap={{ scale: 0.90 }}
            className="w-16 h-16 rounded-full bg-neutral-950/40 hover:bg-neutral-900/50 active:bg-neutral-900 border border-neutral-900/60 hover:border-neutral-800/80 text-xl font-sans font-light text-neutral-300 flex items-center justify-center transition-all cursor-pointer shadow-sm"
          >
            0
          </motion.button>

          {/* Delete Button */}
          <motion.button
            onClick={() => handleKeyPress('backspace')}
            whileTap={{ scale: 0.90 }}
            className="w-16 h-16 rounded-full bg-neutral-950/40 hover:bg-neutral-900/50 active:bg-neutral-900 border border-neutral-900/60 hover:border-rose-900/30 text-xl text-neutral-400 hover:text-rose-400 flex items-center justify-center transition-all cursor-pointer shadow-sm"
          >
            <Delete className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>

      {/* Picture Hint Modal overlay */}
      <AnimatePresence>
        {isHintOpen && (
          <div className="fixed inset-0 bg-neutral-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="max-w-[340px] w-full bg-neutral-905 border border-neutral-800/60 rounded-xl p-5 shadow-2xl relative flex flex-col items-center"
              id="hint-modal"
            >
              <button
                onClick={() => {
                  sounds.playClick();
                  setIsHintOpen(false);
                }}
                className="absolute top-3 right-3 text-neutral-400 hover:text-rose-400 transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Polaroid Photo Frame */}
              <div className="bg-white p-3 pb-8 rounded-sm shadow-xl w-full flex flex-col items-center text-neutral-900 mt-2">
                <div className="w-full aspect-square bg-neutral-100 overflow-hidden relative border border-neutral-200">
                  <img
                    src="/1.jpg"
                    alt="Birthday Girl Portrait"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback elegant sketch in polaroid frame if there is no image
                      (e.target as HTMLElement).style.display = 'none';
                      const parent = (e.target as HTMLElement).parentElement;
                      if (parent) {
                        const fallbackTxt = parent.querySelector('.photo-fallback');
                        if (fallbackTxt) fallbackTxt.classList.remove('hidden');
                      }
                    }}
                  />
                  <div className="photo-fallback hidden absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-tr from-rose-50 to-pink-100 p-4 text-center">
                    <span className="text-rose-600 font-cinzel font-bold text-sm tracking-widest mb-1">BIRTHDAY QUEEN</span>
                    <span className="text-[10px] text-rose-500 tracking-wider">Passkey unlocks the box</span>
                  </div>
                </div>
                
                {/* Written hint at standard polaroid bottom */}
                <div className="mt-5 text-center w-full">
                  <p className="font-mono text-[13px] tracking-[0.25em] font-semibold text-neutral-800 uppercase">
                    PASSKEY = 180703
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-neutral-500 mt-4 text-center leading-relaxed font-sans max-w-[250px]">
                Enter passcode <span className="text-rose-400 font-semibold font-mono">180703</span> to access your beautiful birthday gift drawer! 🎁
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
