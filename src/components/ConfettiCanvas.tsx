/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';

interface ConfettiCanvasProps {
  active: boolean;
}

export default function ConfettiCanvas({ active }: ConfettiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const colors = [
      '#FF5252', // Warm Red
      '#FF4081', // Hot Pink
      '#E040FB', // Purple
      '#7C4DFF', // Indigo Deep
      '#FF9100', // Orange neon
      '#FFD700', // Gold/Yellow
      '#40C4FF', // Light Blue
      '#69F0AE', // Mint Green
    ];

    interface Particle {
      x: number;
      y: number;
      size: number;
      color: string;
      speedX: number;
      speedY: number;
      rotation: number;
      rotationSpeed: number;
      opacity: number;
      shape: 'square' | 'circle' | 'triangle';
    }

    const particles: Particle[] = [];

    // Trigger a dual-burst from bottom left and bottom right corners
    const triggerBurst = () => {
      // Left burst
      for (let i = 0; i < 90; i++) {
        particles.push({
          x: 0,
          y: height - 10,
          size: Math.random() * 8 + 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          speedX: Math.random() * 15 + 5,
          speedY: -(Math.random() * 22 + 10),
          rotation: Math.random() * 360,
          rotationSpeed: Math.random() * 6 - 3,
          opacity: 1.0,
          shape: Math.random() > 0.6 ? 'circle' : Math.random() > 0.5 ? 'triangle' : 'square',
        });
      }

      // Right burst
      for (let i = 0; i < 90; i++) {
        particles.push({
          x: width,
          y: height - 10,
          size: Math.random() * 8 + 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          speedX: -(Math.random() * 15 + 5),
          speedY: -(Math.random() * 22 + 10),
          rotation: Math.random() * 360,
          rotationSpeed: Math.random() * 6 - 3,
          opacity: 1.0,
          shape: Math.random() > 0.6 ? 'circle' : Math.random() > 0.5 ? 'triangle' : 'square',
        });
      }
    };

    triggerBurst();

    // Also slowly trickle some floating glitter from top to keep the vibe going
    const topTrickleCount = 40;
    for (let i = 0; i < topTrickleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: -50 - Math.random() * 500,
        size: Math.random() * 6 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: Math.random() * 4 - 2,
        speedY: Math.random() * 4 + 2,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 2 - 1,
        opacity: 0.9,
        shape: 'square',
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.speedY += 0.35; // gravity
        p.speedX *= 0.98; // atmospheric drag
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        // Softly fade on falling out
        if (p.y > height - 100) {
          p.opacity -= 0.015;
        }

        if (p.opacity <= 0 || p.y > height) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        
        ctx.beginPath();
        if (p.shape === 'circle') {
          ctx.arc(0, 0, p.size / 2, 0, 2 * Math.PI);
          ctx.fill();
        } else if (p.shape === 'triangle') {
          ctx.moveTo(0, -p.size / 2);
          ctx.lineTo(p.size / 2, p.size / 2);
          ctx.lineTo(-p.size / 2, p.size / 2);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        }
        
        ctx.restore();
      }

      if (particles.length > 0) {
        animationFrameId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      id="confetti-canvas"
      className="fixed inset-0 pointer-events-none z-[9999] w-full h-full"
    />
  );
}
