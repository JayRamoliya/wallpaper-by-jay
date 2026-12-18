import React, { useState } from 'react';
import { heroConfig } from '../data/heroConfig';

interface HanumanPortraitProps {
  imageSrc?: string;
  altText?: string;
}

export const HanumanPortrait: React.FC<HanumanPortraitProps> = ({
  imageSrc = heroConfig.image,
  altText = heroConfig.alt,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative z-10 flex h-[64%] w-[64%] items-center justify-center">
      {/* Subtle rim aura hugging the portrait silhouette */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-full"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle, rgba(234, 88, 12, 0.24) 42%, rgba(194, 65, 12, 0.1) 66%, transparent 78%)',
        }}
      />

      {!hasError ? (
        <img
          src={imageSrc}
          alt={altText}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="async"
          onError={() => setHasError(true)}
          className="hanuman-portrait-mask relative h-full w-full select-none object-cover object-center"
          style={{
            filter: 'contrast(1.04) saturate(1.06) drop-shadow(0 0 28px rgba(234, 88, 12, 0.22))',
          }}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#D4AF37]/30 bg-gradient-to-b from-[#2A0905] via-[#120302] to-[#050101] p-6 text-center"
          role="img"
          aria-label="Sacred emblem of Lord Hanuman"
        >
          <span className="font-devanagari text-4xl font-semibold text-[#F59E0B] sm:text-5xl">
            ॐ
          </span>
          <span className="font-devanagari mt-3 text-lg text-[#F7E7CE]/90">
            ॥ श्री हनुमते नमः ॥
          </span>
        </div>
      )}
    </div>
  );
};
