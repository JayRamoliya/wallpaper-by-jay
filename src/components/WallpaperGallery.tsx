import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Download, Eye, Loader2 } from 'lucide-react';
import {
  WALLPAPER_CATEGORIES,
  WallpaperFilterCategory,
  WallpaperItem,
  formatWallpaperDate,
  getSortedWallpapers,
} from '../data/wallpapers';
import { downloadWallpaper } from '../utils/downloadWallpaper';

interface WallpaperGalleryProps {
  onPreview: (wallpaper: WallpaperItem) => void;
  onCategoryChange?: () => void;
}

interface WallpaperCardProps {
  wallpaper: WallpaperItem;
  onPreview: (wallpaper: WallpaperItem) => void;
}

const WallpaperCard: React.FC<WallpaperCardProps> = memo(({ wallpaper, onPreview }) => {
  const [imgError, setImgError] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');

  const handleDownload = useCallback(
    async (e: React.MouseEvent) => {
      e.stopPropagation();
      if (downloadState === 'downloading') return;
      setDownloadState('downloading');
      await downloadWallpaper(wallpaper);
      setDownloadState('done');
      window.setTimeout(() => {
        setDownloadState('idle');
      }, 1800);
    },
    [downloadState, wallpaper],
  );

  const thumbnailSrc = wallpaper.thumbnail ?? wallpaper.image;

  return (
    <article className="wallpaper-card group flex flex-col overflow-hidden rounded-2xl border border-[#EEEEEE] bg-[#FFFFFF] shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#B88632]/65 hover:shadow-[0_14px_34px_rgba(184,134,50,0.12)]">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onPreview(wallpaper)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPreview(wallpaper);
          }
        }}
        aria-label={`View ${wallpaper.title} wallpaper`}
        className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[#F7F6F3] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B88632]"
      >
        {!imgError ? (
          <img
            src={thumbnailSrc}
            alt={`${wallpaper.title} — ${wallpaper.category} devotional wallpaper`}
            width={600}
            height={800}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF8F4] p-6 text-center">
            <span className="font-devanagari text-4xl text-[#B88632]">ॐ</span>
            <p className="font-editorial mt-3 text-lg text-[#171717]">{wallpaper.title}</p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        {/* <div>
          <h3 className="font-editorial truncate text-xl font-semibold tracking-tight text-[#171717]">
            {wallpaper.title}
          </h3>

          <div className="font-sans-ui mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#777777] tabular-nums">
            <span className="font-medium text-[#B88632]">{wallpaper.id}</span>
            <span aria-hidden="true">·</span>
            <span>{wallpaper.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={wallpaper.date}>{formatWallpaperDate(wallpaper.date)}</time>
          </div>
        </div> */}

        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onPreview(wallpaper)}
            className="font-sans-ui flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#EEEEEE] bg-[#FFFFFF] px-3 py-2 text-xs font-medium whitespace-nowrap text-[#222222] transition-colors duration-200 hover:border-[#B88632] hover:text-[#B88632] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632]"
          >
            <Eye className="h-3.5 w-3.5 shrink-0" />
            <span>View</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={downloadState === 'downloading'}
            className="font-sans-ui flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#B88632] bg-[#B88632] px-3 py-2 text-xs font-medium whitespace-nowrap text-[#FFFFFF] transition-colors duration-200 hover:border-[#9E7024] hover:bg-[#9E7024] disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632]"
          >
            {downloadState === 'downloading' ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
            ) : downloadState === 'done' ? (
              <Check className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Download className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>
              {downloadState === 'downloading'
                ? 'Saving...'
                : downloadState === 'done'
                  ? 'Saved'
                  : 'Download'}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
});

WallpaperCard.displayName = 'WallpaperCard';

export const WallpaperGallery: React.FC<WallpaperGalleryProps> = ({
  onPreview,
  onCategoryChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<WallpaperFilterCategory>('All Wallpapers');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const isFirstMountRef = useRef(true);

  const sortedWallpapers = useMemo(() => getSortedWallpapers(), []);

  const categoryCounts = useMemo(() => {
    const counts = new Map<WallpaperFilterCategory, number>();
    for (const cat of WALLPAPER_CATEGORIES) {
      counts.set(cat, 0);
    }
    counts.set('All Wallpapers', sortedWallpapers.length);
    for (const item of sortedWallpapers) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return counts;
  }, [sortedWallpapers]);

  const filteredWallpapers = useMemo(() => {
    if (selectedCategory === 'All Wallpapers') {
      return sortedWallpapers;
    }
    return sortedWallpapers.filter((item) => item.category === selectedCategory);
  }, [selectedCategory, sortedWallpapers]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!isDropdownOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDropdownOpen]);

  // Notify parent once when category filter changes layout height
  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }
    onCategoryChange?.();
  }, [selectedCategory, onCategoryChange]);

  const handleSelectCategory = (category: WallpaperFilterCategory) => {
    setSelectedCategory(category);
    setIsDropdownOpen(false);
  };

  const selectedCount = categoryCounts.get(selectedCategory) ?? 0;

  return (
    <section
      id="wallpapers-gallery"
      aria-labelledby="gallery-heading"
      className="relative z-10 min-h-[100dvh] w-full bg-[#FFFFFF] px-4 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header (Left) + Category Dropdown Filter (Right) */}
        <div className="gallery-reveal relative z-30 flex flex-col gap-6 border-b border-[#EEEEEE] pb-8 md:flex-row md:items-end md:justify-between">
          <header className="max-w-2xl text-left">
            <h2
              id="gallery-heading"
              className="font-editorial text-4xl font-semibold tracking-tight text-[#171717] text-balance sm:text-5xl lg:text-6xl"
            >
              Divine Wallpapers
            </h2>
            <p className="font-sans-ui mt-2.5 text-sm leading-relaxed text-[#777777] sm:mt-3 sm:text-base">
              Bring divine blessings to your screen, every day.
            </p>
          </header>

          {/* Category Filter Dropdown */}
          <div ref={dropdownRef} className="relative w-full md:w-64 lg:w-72">
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={isDropdownOpen}
              aria-label={`Filter wallpapers by category, currently ${selectedCategory}`}
              className={`font-sans-ui flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#222222] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632] ${
                isDropdownOpen
                  ? 'border-[#B88632] shadow-[0_8px_24px_rgba(184,134,50,0.12)]'
                  : 'border-[#EEEEEE] shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:border-[#B88632]/70'
              }`}
            >
              <span className="truncate">{selectedCategory}</span>
              <span className="flex shrink-0 items-center gap-2.5">
                <span className="tabular-nums text-xs font-medium text-[#B88632]">
                  {selectedCount}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#B88632] transition-transform duration-200 ${
                    isDropdownOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </span>
            </button>

            <div
              role="listbox"
              aria-label="Wallpaper categories"
              aria-hidden={!isDropdownOpen}
              className={`absolute right-0 left-0 z-40 mt-2 origin-top overflow-hidden rounded-xl border border-[#EEEEEE] bg-[#FFFFFF] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.1)] transition-all duration-200 ease-out ${
                isDropdownOpen
                  ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                  : 'pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0'
              }`}
            >
              {WALLPAPER_CATEGORIES.map((category) => {
                const count = categoryCounts.get(category) ?? 0;
                const isActive = selectedCategory === category;

                return (
                  <button
                    key={category}
                    role="option"
                    type="button"
                    tabIndex={isDropdownOpen ? 0 : -1}
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(category)}
                    className={`font-sans-ui flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3.5 py-2 text-left text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B88632] ${
                      isActive
                        ? 'bg-[#B88632]/10 font-medium text-[#B88632]'
                        : 'text-[#222222] hover:bg-[#FAFAFA] hover:text-[#B88632]'
                    }`}
                  >
                    <span className="truncate">{category}</span>
                    <span className="flex shrink-0 items-center gap-2">
                      <span
                        className={`tabular-nums text-xs ${
                          isActive ? 'font-medium text-[#B88632]' : 'text-[#777777]'
                        }`}
                      >
                        {count}
                      </span>
                      {isActive && <Check className="h-3.5 w-3.5 text-[#B88632]" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Wallpapers Grid or Empty State */}
        {filteredWallpapers.length > 0 ? (
          <div className="gallery-grid-reveal mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 xl:grid-cols-4">
            {filteredWallpapers.map((wallpaper) => (
              <WallpaperCard
                key={wallpaper.id}
                wallpaper={wallpaper}
                onPreview={onPreview}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-[#EEEEEE] bg-[#FAFAFA] px-6 py-16 text-center">
            <span className="font-devanagari text-3xl text-[#B88632]">ॐ</span>
            <h3 className="font-editorial mt-4 text-2xl font-semibold text-[#171717]">
              No wallpapers in {selectedCategory} yet
            </h3>
            <p className="font-sans-ui mt-2 max-w-md text-sm text-[#777777]">
              New sacred wallpapers are added daily. Explore all available artworks or check back soon.
            </p>
            {selectedCategory !== 'All Wallpapers' && (
              <button
                type="button"
                onClick={() => handleSelectCategory('All Wallpapers')}
                className="font-sans-ui mt-6 min-h-[42px] cursor-pointer rounded-lg border border-[#B88632] bg-[#B88632] px-5 py-2 text-xs font-medium text-[#FFFFFF] transition-colors duration-200 hover:border-[#9E7024] hover:bg-[#9E7024] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632]"
              >
                View All Wallpapers
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
