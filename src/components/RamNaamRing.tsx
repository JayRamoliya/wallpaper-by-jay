import React from 'react';
import { heroConfig } from '../data/heroConfig';

interface RamNaamRingProps {
  repetitions?: number;
  mantra?: string;
}

export const RamNaamRing: React.FC<RamNaamRingProps> = ({
  repetitions = 12,
  mantra = heroConfig.ringMantra,
}) => {
  const radius = 342;
  const dividerRadius = 351;
  const center = 400;

  const items = Array.from({ length: repetitions }, (_, index) => {
    const startOffset = `${((index + 0.5) / repetitions) * 100}%`;
    const dividerAngleRad = ((index / repetitions) * 2 * Math.PI) - Math.PI / 2;
    const dotX = center + dividerRadius * Math.cos(dividerAngleRad);
    const dotY = center + dividerRadius * Math.sin(dividerAngleRad);

    return {
      index,
      startOffset,
      dotX,
      dotY,
      angleDeg: (index / repetitions) * 360,
    };
  });

  return (
    <div
      className="animate-ram-naam pointer-events-none absolute inset-0 flex items-center justify-center"
      aria-label="Rotating sacred mantra ring"
    >
      <svg
        viewBox="0 0 800 800"
        className="h-full w-full overflow-visible"
        style={{
          filter:
            'drop-shadow(0 0 8px rgba(249, 115, 22, 0.52)) drop-shadow(0 0 22px rgba(234, 88, 12, 0.28))',
        }}
      >
        <defs>
          {/* Clockwise circular path starting at 12 o'clock */}
          <path
            id="ram-naam-circle-path"
            d={`M ${center}, ${center - radius} A ${radius},${radius} 0 1,1 ${
              center - 0.01
            }, ${center - radius} Z`}
            fill="none"
          />

          <linearGradient id="ram-naam-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="30%" stopColor="#F59E0B" />
            <stop offset="65%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>

          <linearGradient id="ram-ring-frame-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#EA580C" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.48" />
          </linearGradient>
        </defs>

        {/* Inner and outer delicate framing rings */}
        <circle
          cx={center}
          cy={center}
          r={323}
          fill="none"
          stroke="url(#ram-ring-frame-grad)"
          strokeWidth="0.9"
        />
        <circle
          cx={center}
          cy={center}
          r={379}
          fill="none"
          stroke="url(#ram-ring-frame-grad)"
          strokeWidth="0.9"
        />

        {/* Subtle golden dividers positioned strictly midway between each mantra */}
        {items.map((item) => (
          <g
            key={`div-${item.index}`}
            transform={`translate(${item.dotX}, ${item.dotY}) rotate(${item.angleDeg})`}
          >
            <path
              d="M 0,-3.2 L 2.2,0 L 0,3.2 L -2.2,0 Z"
              fill="#FBBF24"
              opacity="0.82"
            />
          </g>
        ))}

        {/* Repeated mantra along the circular SVG path */}
        {items.map((item) => (
          <text
            key={`ram-${item.index}`}
            fill="url(#ram-naam-gold-grad)"
            className="font-devanagari select-none"
            fontSize="29"
            fontWeight="600"
            letterSpacing="0"
          >
            <textPath
              href="#ram-naam-circle-path"
              startOffset={item.startOffset}
              textAnchor="middle"
            >
              {mantra}
            </textPath>
          </text>
        ))}
      </svg>
    </div>
  );
};
