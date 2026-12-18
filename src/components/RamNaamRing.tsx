import React, { useEffect, useState } from 'react';
import { heroConfig } from '../data/heroConfig';

interface RamNaamRingProps {
  repetitions?: number;
  mantra?: string;
}

const DEVANAGARI_FONT_STACK =
  "'Noto Serif Devanagari', 'Noto Sans Devanagari', 'Kohinoor Devanagari', 'Devanagari Sangam MN', serif";

export const RamNaamRing: React.FC<RamNaamRingProps> = ({
  repetitions = 12,
  mantra = heroConfig.ringMantra,
}) => {
  const [fontsReady, setFontsReady] = useState<boolean>(() => {
    if (typeof document === 'undefined' || !('fonts' in document)) return true;
    return document.fonts.check('600 29px "Noto Serif Devanagari"', mantra);
  });

  useEffect(() => {
    if (typeof document === 'undefined' || !('fonts' in document)) {
      setFontsReady(true);
      return;
    }

    let cancelled = false;
    let rafId = 0;

    // Fallback timeout ensures mantra text renders even if Google Fonts is blocked/offline
    const fallbackTimer = window.setTimeout(() => {
      if (!cancelled) {
        setFontsReady(true);
      }
    }, 2200);

    const loadDevanagariFonts = async () => {
      try {
        await Promise.allSettled([
          document.fonts.load('600 29px "Noto Serif Devanagari"', mantra),
          document.fonts.load('500 29px "Noto Serif Devanagari"', mantra),
          document.fonts.load('600 29px "Noto Sans Devanagari"', mantra),
          document.fonts.ready,
        ]);
      } finally {
        if (!cancelled) {
          window.clearTimeout(fallbackTimer);
          rafId = window.requestAnimationFrame(() => {
            if (!cancelled) {
              setFontsReady(true);
            }
          });
        }
      }
    };

    void loadDevanagariFonts();

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [mantra]);

  const textRadius = 342;
  const dividerRadius = 351;
  const center = 400;

  const items = Array.from({ length: repetitions }, (_, index) => {
    const dividerAngleDeg = (index / repetitions) * 360;
    const dividerAngleRad = (dividerAngleDeg - 90) * (Math.PI / 180);
    const dotX = center + dividerRadius * Math.cos(dividerAngleRad);
    const dotY = center + dividerRadius * Math.sin(dividerAngleRad);

    // Position each mantra strictly midway between two diamond dividers, tangent to the ring.
    // Using tangent-rotated <text> instead of <textPath> prevents iOS Safari WebKit from splitting
    // Devanagari conjunct ligatures ("श्री") and breaking the top shirorekha bar along curves.
    const textAngleDeg = ((index + 0.5) / repetitions) * 360;
    const textAngleRad = (textAngleDeg - 90) * (Math.PI / 180);
    const textX = center + textRadius * Math.cos(textAngleRad);
    const textY = center + textRadius * Math.sin(textAngleRad);

    return {
      index,
      dotX,
      dotY,
      dividerAngleDeg,
      textX,
      textY,
      textAngleDeg,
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
      >
        <defs>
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
            transform={`translate(${item.dotX}, ${item.dotY}) rotate(${item.dividerAngleDeg})`}
          >
            <path
              d="M 0,-3.2 L 2.2,0 L 0,3.2 L -2.2,0 Z"
              fill="#FBBF24"
              opacity="0.82"
            />
          </g>
        ))}

        {/* Render each mantra as a unified Devanagari text run after Noto Serif Devanagari loads */}
        {fontsReady && (
          <g>
            {items.map((item) => (
              <text
                key={`ram-${item.index}`}
                lang="hi"
                x={0}
                y={0}
                transform={`translate(${item.textX.toFixed(2)}, ${item.textY.toFixed(2)}) rotate(${item.textAngleDeg.toFixed(2)})`}
                fill="url(#ram-naam-gold-grad)"
                className="font-devanagari select-none"
                fontFamily={DEVANAGARI_FONT_STACK}
                fontSize={29}
                fontWeight={600}
                textAnchor="middle"
                textRendering="optimizeLegibility"
                style={{
                  fontSynthesis: 'none',
                  fontVariantLigatures: 'normal',
                  fontFeatureSettings: '"kern" 1, "liga" 1, "clig" 1',
                }}
              >
                {mantra}
              </text>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
};
