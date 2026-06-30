/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ScreenType {
  LOCK = 'LOCK',
  LOADING = 'LOADING',
  GREETING = 'GREETING',
  ACCUMULATOR = 'ACCUMULATOR',
  MEMORIES = 'MEMORIES',
  LETTER_INTRO = 'LETTER_INTRO',
  LETTER_OPEN = 'LETTER_OPEN'
}

export interface MemorySlide {
  id: number;
  imageUrl: string;
  fallbackText: string;
  title: string;
  description: string;
}
