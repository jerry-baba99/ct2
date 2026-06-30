/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScreenType } from './types';
import PasscodeScreen from './components/PasscodeScreen';
import LoadingScreen from './components/LoadingScreen';
import GreetingScreen from './components/GreetingScreen';
import AgeAccumulatorScreen from './components/AgeAccumulatorScreen';
import MemoriesScreen from './components/MemoriesScreen';
import HeartLetterScreen from './components/HeartLetterScreen';
import BackgroundMusic from './components/BackgroundMusic';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>(ScreenType.LOCK);
  const passcode = '180703';
  const targetAge = 23;

  const navigateTo = (screen: ScreenType) => {
    setCurrentScreen(screen);
  };

  const handlePasscodeSuccess = () => {
    navigateTo(ScreenType.LOADING);
  };

  const handleLoadingComplete = () => {
    navigateTo(ScreenType.GREETING);
  };

  const handleGreetingStart = () => {
    navigateTo(ScreenType.ACCUMULATOR);
  };

  const handleAccumulatorNext = () => {
    navigateTo(ScreenType.MEMORIES);
  };

  const handleMemoriesNext = () => {
    navigateTo(ScreenType.LETTER_INTRO);
  };

  const handleRestart = () => {
    navigateTo(ScreenType.LOCK);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col justify-between overflow-hidden relative font-sans">
      
      {/* Background Ambient Ambient Audio HUD control */}
      <BackgroundMusic />

      {/* Universal thin atmospheric vignette overlay */}
      <div className="absolute inset-0 bg-radial-[circle_at_top,_var(--tw-gradient-stops)] from-transparent via-neutral-950/40 to-neutral-950 pointer-events-none z-0" />


      <main className="flex-grow z-10">
        <AnimatePresence mode="wait">
          {currentScreen === ScreenType.LOCK && (
            <motion.div
              key="screen-lock"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <PasscodeScreen onSuccess={handlePasscodeSuccess} passcode={passcode} />
            </motion.div>
          )}

          {currentScreen === ScreenType.LOADING && (
            <motion.div
              key="screen-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <LoadingScreen onComplete={handleLoadingComplete} />
            </motion.div>
          )}

          {currentScreen === ScreenType.GREETING && (
            <motion.div
              key="screen-greeting"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <GreetingScreen onStart={handleGreetingStart} />
            </motion.div>
          )}

          {currentScreen === ScreenType.ACCUMULATOR && (
            <motion.div
              key="screen-accumulator"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <AgeAccumulatorScreen onNext={handleAccumulatorNext} targetAge={targetAge} />
            </motion.div>
          )}

          {currentScreen === ScreenType.MEMORIES && (
            <motion.div
              key="screen-memories"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <MemoriesScreen onNext={handleMemoriesNext} />
            </motion.div>
          )}

          {currentScreen === ScreenType.LETTER_INTRO && (
            <motion.div
              key="screen-letter-intro"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <HeartLetterScreen onRestart={handleRestart} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
    </div>
  );
}
