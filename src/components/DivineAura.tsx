import React from 'react';

export const DivineAura: React.FC = () => {
  const rayCount = 24;
  const rays = Array.from({ length: rayCount }, (_, i) => i * (360 / rayCount));

  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Deep warm burnt-orange & maroon temple backdrop glow */}
      <div
        className="absolute h-[135%] w-[135%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(154, 52, 18, 0.28) 0%, rgba(92, 18, 10, 0.22) 38%, rgba(30, 5, 4, 0.1) 62%, transparent 76%)',
        }}
      />

      {/* Gentle rotating celestial light rays behind Hanuman Ji */}
      <div
        className="animate-sacred-rays absolute h-[128%] w-[128%] opacity-30"
        style={{
          WebkitMaskImage:
            'radial-gradient(circle, rgba(0,0,0,0.9) 18%, rgba(0,0,0,0.45) 48%, transparent 72%)',
          maskImage:
            'radial-gradient(circle, rgba(0,0,0,0.9) 18%, rgba(0,0,0,0.45) 48%, transparent 72%)',
        }}
      >
        <svg viewBox="0 0 800 800" className="h-full w-full">
          <defs>
            <linearGradient id="ray-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
              <stop offset="45%" stopColor="#EA580C" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <g transform="translate(400 400)">
            {rays.map((angle, idx) => (
              <polygon
                key={angle}
                points="0,0 -14,-390 14,-390"
                fill="url(#ray-gradient)"
                opacity={idx % 2 === 0 ? 0.55 : 0.25}
                transform={`rotate(${angle})`}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Breathing Sindoor Orange & Saffron core aura */}
      <div
        className="animate-aura-breathe absolute h-[92%] w-[92%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(249, 115, 22, 0.42) 0%, rgba(234, 88, 12, 0.28) 32%, rgba(153, 27, 27, 0.14) 56%, transparent 74%)',
          filter: 'blur(22px)',
        }}
      />

      {/* Focused golden-saffron inner nimbus directly behind crown & face */}
      <div
        className="animate-aura-breathe absolute h-[58%] w-[58%] rounded-full"
        style={{
          animationDelay: '-2.2s',
          background:
            'radial-gradient(circle, rgba(251, 191, 36, 0.26) 0%, rgba(245, 158, 11, 0.14) 45%, transparent 72%)',
          filter: 'blur(14px)',
        }}
      />
    </div>
  );
};
