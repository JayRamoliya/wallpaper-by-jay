import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  twinkleSpeed: number;
  color: string;
}

const PARTICLE_COLORS = [
  '253, 230, 138', // Soft pale gold
  '245, 158, 11',  // Saffron gold
  '212, 175, 55',  // Antique gold
  '234, 88, 12',   // Warm sindoor ember
];

export const SacredParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const createParticle = (initialY?: number): Particle => {
      const color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
      return {
        x: Math.random() * width,
        y: initialY !== undefined ? initialY : height + Math.random() * 40,
        radius: 0.7 + Math.random() * 1.9,
        speedY: 0.14 + Math.random() * 0.34,
        swayAmp: 0.15 + Math.random() * 0.45,
        swayFreq: 0.004 + Math.random() * 0.008,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.16 + Math.random() * 0.55,
        twinkleSpeed: 0.008 + Math.random() * 0.015,
        color,
      };
    };

    const initParticles = () => {
      const count = width < 640 ? 34 : 58;
      particles = Array.from({ length: count }, () =>
        createParticle(Math.random() * height),
      );
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          p.y -= p.speedY;
          p.x += Math.sin(time * p.swayFreq + p.phase) * p.swayAmp;

          if (p.y < -16) {
            particles[i] = createParticle();
            continue;
          }
        }

        const twinkle = reducedMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * p.twinkleSpeed + p.phase);
        const currentAlpha = p.alpha * twinkle;

        // Soft glowing dust mote
        const glowRadius = p.radius * 3.4;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
        grad.addColorStop(0, `rgba(${p.color}, ${currentAlpha})`);
        grad.addColorStop(0.45, `rgba(${p.color}, ${currentAlpha * 0.35})`);
        grad.addColorStop(1, `rgba(${p.color}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    if (reducedMotion) {
      drawFrame(0);
    } else {
      animationFrameId = window.requestAnimationFrame(drawFrame);
    }

    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10"
      aria-hidden="true"
    />
  );
};
