/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Instantiate audio with correct looping
    const audio = new Audio('/55.mp3');
    audio.loop = true;
    audio.volume = 0.5; // Sweet romantic background level
    audioRef.current = audio;

    const startPlayingOnInteraction = () => {
      if (hasInteracted) return;
      
      audio.play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
          removeListeners();
        })
        .catch(() => {
          // Autoplay blocked - will wait for next tap or toggle button press
        });
    };

    const addListeners = () => {
      window.addEventListener('click', startPlayingOnInteraction);
      window.addEventListener('keydown', startPlayingOnInteraction);
      window.addEventListener('touchstart', startPlayingOnInteraction);
    };

    const removeListeners = () => {
      window.removeEventListener('click', startPlayingOnInteraction);
      window.removeEventListener('keydown', startPlayingOnInteraction);
      window.removeEventListener('touchstart', startPlayingOnInteraction);
    };

    addListeners();

    return () => {
      removeListeners();
      audio.pause();
      audioRef.current = null;
    };
  }, [hasInteracted]);

  const togglePlayPause = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch(err => {
          console.error("Audio play failed:", err);
        });
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 select-none pointer-events-auto" id="background-player-hud">
      <motion.button
        onClick={togglePlayPause}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className={`flex items-center gap-2 px-4 py-2 rounded-full border shadow-xl transition-all duration-300 group cursor-pointer ${
          isPlaying
            ? 'bg-neutral-950/85 border-rose-500/35 text-rose-450'
            : 'bg-neutral-95 bg-neutral-900/60 border-neutral-800 text-neutral-400'
        }`}
      >
        {/* Animated dynamic soundwave bar or spinning disk indicator */}
        <div className="relative flex items-center justify-center w-5 h-5">
          {isPlaying ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full border border-dashed border-rose-500 flex items-center justify-center"
            >
              <Music className="w-3 h-3 text-rose-500" />
            </motion.div>
          ) : (
            <VolumeX className="w-4 h-4 text-neutral-500" />
          )}

          {/* Bubbling live music sparklers when actively playing */}
          {isPlaying && (
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-pink-500 rounded-full animate-ping pointer-events-none" />
          )}
        </div>

        {/* Text prompt status indicator */}
        <span className="text-[11px] tracking-widest font-mono font-medium uppercase font-semibold">
          {isPlaying ? 'Music Live' : 'Music Paused'}
        </span>

        {/* Dynamic Equalizer lines inside button */}
        {isPlaying && (
          <div className="flex items-end gap-[2px] h-3 ml-1" id="music-equalizer-bars">
            <span className="w-[2px] h-2 bg-rose-500 rounded-full animate-[pulse_0.7s_infinite_alternate]" />
            <span className="w-[2px] h-3 bg-pink-500 rounded-full animate-[pulse_0.5s_infinite_alternate_delay-100]" />
            <span className="w-[2px] h-1.5 bg-rose-400 rounded-full animate-[pulse_0.9s_infinite_alternate_delay-200]" />
          </div>
        )}
      </motion.button>
    </div>
  );
}
