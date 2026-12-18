import React from 'react';

export const GoldenHalo: React.FC = () => {
  const petalCount = 36;
  const petals = Array.from({ length: petalCount }, (_, i) => i * (360 / petalCount));

  return (
    <div
      className="animate-halo-pulse pointer-events-none absolute inset-0 flex items-center justify-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 800 800"
        className="h-full w-full overflow-visible"
        style={{
          filter: 'drop-shadow(0 0 18px rgba(245, 158, 11, 0.35))',
        }}
      >
        <defs>
          <radialGradient id="halo-ring-glow" cx="50%" cy="50%" r="50%">
            <stop offset="56%" stopColor="#F59E0B" stopOpacity="0" />
            <stop offset="68%" stopColor="#F59E0B" stopOpacity="0.18" />
            <stop offset="73%" stopColor="#FDE68A" stopOpacity="0.34" />
            <stop offset="78%" stopColor="#EA580C" stopOpacity="0.14" />
            <stop offset="88%" stopColor="#EA580C" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="antique-gold-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#D4AF37" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#F97316" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Soft luminous circular halo mist */}
        <circle cx="400" cy="400" r="325" fill="url(#halo-ring-glow)" />

        {/* Delicate sacred Prabhamandala concentric borders */}
        <circle
          cx="400"
          cy="400"
          r="272"
          fill="none"
          stroke="url(#antique-gold-stroke)"
          strokeWidth="1.25"
          opacity="0.65"
        />
        <circle
          cx="400"
          cy="400"
          r="286"
          fill="none"
          stroke="url(#antique-gold-stroke)"
          strokeWidth="0.75"
          strokeDasharray="3 7"
          opacity="0.55"
        />
        <circle
          cx="400"
          cy="400"
          r="302"
          fill="none"
          stroke="url(#antique-gold-stroke)"
          strokeWidth="1"
          opacity="0.45"
        />

        {/* Subtle lotus petal rays around the golden halo */}
        <g transform="translate(400 400)" opacity="0.52">
          {petals.map((angle, idx) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path
                d={
                  idx % 2 === 0
                    ? 'M 0,-272 Q 5,-288 0,-302 Q -5,-288 0,-272 Z'
                    : 'M 0,-276 L 0,-294'
                }
                fill={idx % 2 === 0 ? '#FDE68A' : 'none'}
                stroke="#D4AF37"
                strokeWidth={idx % 2 === 0 ? '0.6' : '0.8'}
                opacity={idx % 2 === 0 ? '0.55' : '0.4'}
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};
