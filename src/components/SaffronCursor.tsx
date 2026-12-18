import React, { useEffect, useRef, useState } from 'react';

const TRAIL_COUNT = 4;
const PARTICLE_LIFETIME_MS = 380;
const SPAWN_DISTANCE_SQ = 144; // ~12px between spawned saffron motes

interface TrailParticle {
  x: number;
  y: number;
  bornAt: number;
  driftX: number;
  driftY: number;
  active: boolean;
}

const INTERACTIVE_SELECTOR =
  'button, a, input, textarea, select, [role="button"], [role="option"], [role="tab"], [contenteditable="true"], label';

export const SaffronCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);

  const glowRef = useRef<HTMLDivElement | null>(null);
  const particleRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Evaluate fine pointer + reduced motion preference cleanly
  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateAvailability = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    updateAvailability();
    pointerQuery.addEventListener('change', updateAvailability);
    motionQuery.addEventListener('change', updateAvailability);

    return () => {
      pointerQuery.removeEventListener('change', updateAvailability);
      motionQuery.removeEventListener('change', updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let isVisible = false;
    let isInteractive = false;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let lastSpawnTime = 0;
    let nextParticleIndex = 0;

    const particles: TrailParticle[] = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -100,
      y: -100,
      bornAt: 0,
      driftX: 0,
      driftY: 0,
      active: false,
    }));

    const setAccentOpacity = () => {
      const opacity = isVisible && !isInteractive ? '1' : '0';
      if (glowRef.current) glowRef.current.style.opacity = opacity;
    };

    const tick = (now: number) => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.32;
      currentY += dy * 0.32;

      const settled = Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25;
      if (settled) {
        currentX = targetX;
        currentY = targetY;
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      let hasActiveParticles = false;

      for (let i = 0; i < TRAIL_COUNT; i += 1) {
        const p = particles[i];
        const el = particleRefs.current[i];
        if (!el) continue;

        if (!p.active) {
          el.style.opacity = '0';
          continue;
        }

        const age = now - p.bornAt;
        if (age >= PARTICLE_LIFETIME_MS) {
          p.active = false;
          el.style.opacity = '0';
          continue;
        }

        hasActiveParticles = true;
        const progress = age / PARTICLE_LIFETIME_MS;
        const easeOut = 1 - progress * progress;
        const px = p.x + p.driftX * progress;
        const py = p.y + p.driftY * progress;
        const scale = 1 - progress * 0.72;

        el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = (easeOut * 0.78).toFixed(3);
      }

      if (!settled || hasActiveParticles) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        currentX = targetX;
        currentY = targetY;
        lastSpawnX = targetX;
        lastSpawnY = targetY;
      }

      const target = e.target as Element | null;
      const nextInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (nextInteractive !== isInteractive) {
        isInteractive = nextInteractive;
      }
      setAccentOpacity();

      // Spawn glowing saffron trail particle along movement when not hovering interactive controls
      if (!isInteractive) {
        const distX = targetX - lastSpawnX;
        const distY = targetY - lastSpawnY;
        if (
          distX * distX + distY * distY >= SPAWN_DISTANCE_SQ &&
          now - lastSpawnTime >= 26
        ) {
          const slot = particles[nextParticleIndex];
          slot.x = targetX;
          slot.y = targetY;
          slot.bornAt = now;
          slot.driftX = -distX * 0.12 + ((nextParticleIndex % 2 === 0 ? 1 : -1) * 4);
          slot.driftY = -distY * 0.12 + 6;
          slot.active = true;

          nextParticleIndex = (nextParticleIndex + 1) % TRAIL_COUNT;
          lastSpawnX = targetX;
          lastSpawnY = targetY;
          lastSpawnTime = now;
        }
      }

      ensureLoop();
    };

    const handleMouseLeave = () => {
      isVisible = false;
      setAccentOpacity();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleMouseLeave);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Subtle saffron/orange aura around the native pointer */}
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-9 w-9 rounded-full opacity-0 transition-opacity duration-150 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(234, 88, 12, 0.26) 0%, rgba(245, 158, 11, 0.14) 48%, rgba(245, 158, 11, 0) 75%)',
        }}
      />

      {/* 4 tiny glowing saffron trail particles */}
      {Array.from({ length: TRAIL_COUNT }).map((_, index) => (
        <span
          key={index}
          ref={(el) => {
            particleRefs.current[index] = el;
          }}
          className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full opacity-0 will-change-transform"
          style={{
            background:
              'radial-gradient(circle, #FFCC70 0%, #EA580C 62%, rgba(234, 88, 12, 0) 100%)',
            boxShadow: '0 0 8px rgba(234, 88, 12, 0.55)',
          }}
        />
      ))}
    </div>
  );
};
