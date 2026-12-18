import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  twinkleSpeed: number;
  spriteIndex: number;
}

const PARTICLE_COLORS = [
  '253, 230, 138', // Soft pale gold
  '245, 158, 11',  // Saffron gold
  '212, 175, 55',  // Antique gold
  '234, 88, 12',   // Warm sindoor ember
];

function createParticleSprites(): HTMLCanvasElement[] {
  const spriteSize = 24;
  const half = spriteSize / 2;

  return PARTICLE_COLORS.map((color) => {
    const offscreen = document.createElement('canvas');
    offscreen.width = spriteSize;
    offscreen.height = spriteSize;
    const offCtx = offscreen.getContext('2d');
    if (offCtx) {
      const grad = offCtx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, `rgba(${color}, 1)`);
      grad.addColorStop(0.42, `rgba(${color}, 0.36)`);
      grad.addColorStop(1, `rgba(${color}, 0)`);
      offCtx.fillStyle = grad;
      offCtx.beginPath();
      offCtx.arc(half, half, half, 0, Math.PI * 2);
      offCtx.fill();
    }
    return offscreen;
  });
}

export const SacredParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sprites = createParticleSprites();
    let animationFrameId = 0;
    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;
    let particles: Particle[] = [];
    let isInViewport = true;
    let isTabVisible = !document.hidden;

    const createParticle = (initialY?: number): Particle => {
      const radius = 0.7 + Math.random() * 1.7;
      return {
        x: Math.random() * width,
        y: initialY !== undefined ? initialY : height + Math.random() * 32,
        size: radius * 6.4,
        speedY: 0.16 + Math.random() * 0.32,
        swayAmp: 0.14 + Math.random() * 0.38,
        swayFreq: 0.004 + Math.random() * 0.007,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.18 + Math.random() * 0.52,
        twinkleSpeed: 0.008 + Math.random() * 0.014,
        spriteIndex: Math.floor(Math.random() * sprites.length),
      };
    };

    const initParticles = () => {
      const count = width < 640 ? 16 : 28;
      particles = Array.from({ length: count }, () =>
        createParticle(Math.random() * height),
      );
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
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

          if (p.y < -20) {
            particles[i] = createParticle();
            continue;
          }
        }

        const twinkle = reducedMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * p.twinkleSpeed + p.phase);

        ctx.globalAlpha = p.alpha * twinkle;
        const halfSize = p.size * 0.5;
        ctx.drawImage(
          sprites[p.spriteIndex],
          p.x - halfSize,
          p.y - halfSize,
          p.size,
          p.size,
        );
      }

      ctx.globalAlpha = 1;

      if (!reducedMotion && isInViewport && isTabVisible) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      } else {
        animationFrameId = 0;
      }
    };

    const syncLoop = () => {
      if (reducedMotion) return;
      if (isInViewport && isTabVisible) {
        if (!animationFrameId) {
          animationFrameId = window.requestAnimationFrame(drawFrame);
        }
      } else if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    let resizeTimeout = 0;
    const handleResize = () => {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        resize();
        if (reducedMotion) {
          drawFrame(0);
        }
      }, 150);
    };
    window.addEventListener('resize', handleResize);

    resize();
    if (reducedMotion) {
      drawFrame(0);
    } else {
      syncLoop();
    }

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.clearTimeout(resizeTimeout);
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
