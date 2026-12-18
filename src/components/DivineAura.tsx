import React from 'react';

export const DivineAura: React.FC = () => {
  const rayCount = 16;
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
        className="animate-sacred-rays absolute h-[128%] w-[128%] opacity-28"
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
                points="0,0 -16,-390 16,-390"
                fill="url(#ray-gradient)"
                opacity={idx % 2 === 0 ? 0.55 : 0.28}
                transform={`rotate(${angle})`}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Breathing Sindoor Orange & Saffron core aura (soft gradient without blur filter) */}
      <div
        className="animate-aura-breathe absolute h-[96%] w-[96%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(249, 115, 22, 0.36) 0%, rgba(234, 88, 12, 0.24) 28%, rgba(153, 27, 27, 0.12) 52%, transparent 72%)',
        }}
      />

      {/* Focused golden-saffron inner nimbus directly behind crown & face */}
      <div
        className="animate-aura-breathe absolute h-[62%] w-[62%] rounded-full"
        style={{
          animationDelay: '-2.2s',
          background:
            'radial-gradient(circle, rgba(251, 191, 36, 0.24) 0%, rgba(245, 158, 11, 0.12) 44%, transparent 72%)',
        }}
      />
    </div>
  );
};
