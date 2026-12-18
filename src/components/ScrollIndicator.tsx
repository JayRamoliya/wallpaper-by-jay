import React from 'react';
import { ChevronDown } from 'lucide-react';
import { heroConfig } from '../data/heroConfig';

interface ScrollIndicatorProps {
  onExplore: () => void;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({ onExplore }) => {
  return (
    <div className="pointer-events-auto absolute inset-x-0 bottom-4 z-30 flex flex-col items-center px-4 sm:bottom-6">
      <p
        className="font-devanagari mb-2 text-center text-xs tracking-[0.14em] text-[#FDE68A]/75 sm:mb-2.5 sm:text-sm"
        style={{
          textShadow: '0 0 14px rgba(234, 88, 12, 0.45)',
        }}
      >
        {heroConfig.invocation}
      </p>

      <button
        type="button"
        onClick={onExplore}
        aria-label="Scroll to explore wallpapers"
        className="group flex min-h-[44px] cursor-pointer flex-col items-center gap-1.5 rounded-lg px-4 py-1 text-center transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
      >
        <span
          className="font-sans-ui text-[10px] font-medium tracking-[0.24em] text-[#FDE68A]/85 transition-colors duration-200 group-hover:text-[#FEF08A] sm:text-[11px]"
          style={{
            textShadow: '0 0 14px rgba(245, 158, 11, 0.35)',
          }}
        >
          SCROLL TO EXPLORE WALLPAPERS
        </span>

        <span
          aria-hidden="true"
          className="h-5 w-px bg-gradient-to-b from-[#F59E0B]/80 via-[#D4AF37]/45 to-transparent sm:h-6"
        />

        <span
          aria-hidden="true"
          className="animate-scroll-arrow flex items-center justify-center text-[#F59E0B] transition-colors duration-200 group-hover:text-[#FEF08A]"
          style={{
            filter: 'drop-shadow(0 0 8px rgba(245, 158, 11, 0.55))',
          }}
        >
          <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
        </span>
      </button>
    </div>
  );
};
