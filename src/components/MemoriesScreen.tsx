/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, Sparkles, HeartHandshake } from 'lucide-react';
import { sounds } from '../utils/audio';

interface MemoriesScreenProps {
  onNext: () => void;
}

interface MemoryCard {
  id: number;
  imageUrl: string;
  title: string;
  quote: string;
}

export default function MemoriesScreen({ onNext }: MemoriesScreenProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const memories: MemoryCard[] = [
    {
      id: 1,
      imageUrl: '/2.jpg',
      title: 'Your Magical Smile',
      quote: 'The way your laugh fills up the room makes my whole world shine.'
    },
    {
      id: 2,
      imageUrl: '/3.jpg',
      title: 'Warmth and Elegance',
      quote: 'You bring a beautiful light to my life, and I cherish every second.'
    },
    {
      id: 3,
      imageUrl: '/4.jpg',
      title: 'Cherished Snapshots',
      quote: 'Every memory shared with you is my absolute favorite chapter.'
    },
    {
      id: 4,
      imageUrl: '/5.jpg',
      title: 'Priceless Radiance',
      quote: 'Your presence makes everything feel warm, colorful, and right.'
    },
    {
      id: 5,
      imageUrl: '/6.jpg',
      title: 'My Favorite Person',
      quote: 'Happy 23rd Birthday to the girl who holds my heart forever.'
    }
  ];

  const handleNextCard = () => {
    sounds.playClick();
    setActiveIndex(prev => (prev === memories.length - 1 ? 0 : prev + 1));
  };

  const handlePrevCard = () => {
    sounds.playClick();
    setActiveIndex(prev => (prev === 0 ? memories.length - 1 : prev - 1));
  };

  const handleCircleClick = (idx: number) => {
    sounds.playClick();
    setActiveIndex(idx);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative p-4 select-none bg-neutral-950">
      {/* Background ambient glowing spheres */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[350px] bg-rose-950/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[350px] bg-red-950/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-md w-full flex flex-col items-center z-10" id="memories-panel">
        
        {/* Gallery titles */}
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-serif text-neutral-100 font-medium tracking-wide text-center uppercase mb-1"
        >
          Special Memories
        </motion.h2>

        <p className="text-[10px] font-mono tracking-[0.25em] text-rose-400 font-semibold mb-10 uppercase text-center flex items-center gap-1.5 justify-center">
          <Sparkles className="w-3 h-3 animate-spin" />
          Swipe or tap arrow keys to browse
        </p>

        {/* 3D Focal Carousel container */}
        <div className="w-full relative px-6 flex items-center justify-center h-[340px] mb-8" id="carousel-deck">
          
          {/* Arrow Left */}
          <button
            onClick={handlePrevCard}
            className="absolute left-0 scroll-prev-btn p-2 rounded-full border border-neutral-900 bg-neutral-950/80 hover:bg-neutral-900 hover:text-rose-400 text-neutral-400 cursor-pointer shadow-lg active:scale-90 transition-all z-20"
            id="control-prev"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Core Interactive Card Frame */}
          <div className="relative w-[240px] h-[310px] flex items-center justify-center z-10">
            <AnimatePresence mode="wait">
              {memories.map((card, idx) => {
                const isActive = idx === activeIndex;
                if (!isActive) return null;

                return (
                  <motion.div
                    key={card.id}
                    initial={{ scale: 0.85, opacity: 0, rotateY: -35, x: 20 }}
                    animate={{ scale: 1, opacity: 1, rotateY: 0, x: 0 }}
                    exit={{ scale: 0.85, opacity: 0, rotateY: 35, x: -20 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 120 }}
                    className="absolute inset-0 bg-white p-3.5 pb-10 rounded-sm shadow-[0_25px_50px_rgba(0,0,0,0.6)] border border-neutral-200 text-neutral-900 flex flex-col transform"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    {/* Polaroid Image Box */}
                    <div className="w-full h-[185px] bg-neutral-95 overflow-hidden relative rounded-[2px] border border-neutral-300">
                      <img
                        src={card.imageUrl}
                        alt={card.title}
                        className="w-full h-full object-cover select-none pointer-events-none"
                        onError={(e) => {
                          // Clean load fallback if the user has not uploaded files yet
                          (e.target as HTMLElement).style.display = 'none';
                          const parent = (e.target as HTMLElement).parentElement;
                          if (parent) {
                            const errBox = parent.querySelector('.photo-error-case');
                            if (errBox) errBox.classList.remove('hidden');
                          }
                        }}
                      />
                      {/* Interactive Fallback */}
                      <div className="photo-error-case hidden absolute inset-0 bg-gradient-to-tr from-rose-50 via-pink-100 to-rose-100 flex flex-col items-center justify-center p-4 text-center">
                        <Heart className="w-8 h-8 text-rose-500 fill-rose-500 mb-2 animate-pulse" />
                        <span className="text-[11px] font-mono tracking-widest text-rose-800 uppercase font-bold">{card.title}</span>
                      </div>
                    </div>

                    {/* Polaroid Bottom caption text block */}
                    <div className="flex flex-col mt-4">
                      <h4 className="font-cinzel text-[11px] tracking-widest uppercase font-bold text-neutral-800 text-center truncate">
                        {card.title}
                      </h4>
                      <p className="text-[10px] font-serif italic text-neutral-500 leading-relaxed text-center mt-1.5 px-1 truncate-3-lines">
                        "{card.quote}"
                      </p>
                    </div>

                    {/* Rose decorative ribbon */}
                    <div className="absolute top-0 right-1/2 translate-x-1/2 w-14 h-4.5 bg-rose-500/10 border-b border-rose-500/20 backdrop-blur-sm flex items-center justify-center text-[8px] font-sans text-rose-600 font-bold uppercase tracking-widest">
                      MEMORIES
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Arrow Right */}
          <button
            onClick={handleNextCard}
            className="absolute right-0 scroll-next-btn p-2 rounded-full border border-neutral-900 bg-neutral-950/80 hover:bg-neutral-900 hover:text-rose-400 text-neutral-400 cursor-pointer shadow-lg active:scale-90 transition-all z-20"
            id="control-next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

        {/* Carousel slide indicators list */}
        <div className="flex justify-center gap-2 mb-12" id="carousel-indicator-dots">
          {memories.map((_, idx) => {
            const isSel = idx === activeIndex;
            return (
              <button
                key={idx}
                onClick={() => handleCircleClick(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  isSel ? 'w-4.5 bg-rose-500' : 'bg-neutral-800 hover:bg-neutral-600'
                }`}
              />
            );
          })}
        </div>

        {/* CTA "MESSAGE..." button pill row */}
        <motion.button
          onClick={() => {
            sounds.playClick();
            onNext();
          }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(244,63,94,0.3)' }}
          whileTap={{ scale: 0.95 }}
          className="px-9 py-3.5 bg-gradient-to-r from-rose-600 to-pink-500 rounded-full font-sans font-semibold text-xs tracking-widest text-white cursor-pointer shadow-lg flex items-center gap-2 uppercase border border-rose-500/10"
          id="ready-letter-button"
        >
          <HeartHandshake className="w-4 h-4 text-white" />
          ✉... MESSAGE
        </motion.button>

      </div>
    </div>
  );
}
