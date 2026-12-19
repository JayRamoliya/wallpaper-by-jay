import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Loader2,
} from 'lucide-react';
import {
  WALLPAPERS_PER_PAGE,
  WALLPAPER_CATEGORIES,
  WallpaperFilterCategory,
  WallpaperItem,
  filterWallpapersByCategory,
  getCategoryCounts,
  getOrderedWallpapers,
  getPaginationRange,
  paginateWallpapers,
  wallpapers,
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
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done'>('idle');
  const imgRef = useRef<HTMLImageElement | null>(null);

  const thumbnailSrc = wallpaper.thumbnail ?? wallpaper.image;

  // Handle already-cached images without flashing a skeleton
  useEffect(() => {
    setImgError(false);
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [thumbnailSrc]);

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

  return (
    <article className="wallpaper-card group flex flex-col overflow-hidden rounded-xl border border-[#EEEEEE] bg-[#FFFFFF] shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#B88632]/65 hover:shadow-[0_14px_34px_rgba(184,134,50,0.12)] sm:rounded-2xl">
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
        aria-label={`View ${wallpaper.id} ${wallpaper.category} wallpaper`}
        className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden bg-[#F3F2EE] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B88632]"
      >
        {/* Subtle light-grey skeleton shimmer while thumbnail loads */}
        {!imgLoaded && !imgError && (
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden bg-[#F0EFEA]"
          >
            <div className="animate-skeleton-shimmer h-full w-full bg-gradient-to-r from-transparent via-[#FFFFFF]/70 to-transparent" />
          </div>
        )}

        {!imgError ? (
          <img
            ref={imgRef}
            src={thumbnailSrc}
            alt={`${wallpaper.category} devotional wallpaper ${wallpaper.id}`}
            width={600}
            height={800}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              setImgLoaded(true);
            }}
            className={`h-full w-full object-cover object-center transition-all duration-500 ease-out group-hover:scale-[1.04] ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#FAF8F4] p-4 text-center sm:p-6">
            <span className="font-devanagari text-3xl text-[#B88632] sm:text-4xl">ॐ</span>
            <p className="font-editorial mt-2 text-base text-[#171717] sm:mt-3 sm:text-lg">
              {wallpaper.id}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-2 min-[360px]:p-2.5 sm:p-4 lg:p-3.5 xl:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-sans-ui truncate text-[11px] font-semibold tracking-wide text-[#171717] tabular-nums sm:text-xs">
            {wallpaper.id}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-1 min-[360px]:gap-1.5 sm:mt-3 sm:gap-2 xl:gap-2.5">
          <button
            type="button"
            onClick={() => onPreview(wallpaper)}
            aria-label={`View ${wallpaper.id} wallpaper`}
            className="font-sans-ui flex h-9 w-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#EEEEEE] bg-[#FFFFFF] px-0 text-xs font-medium whitespace-nowrap text-[#222222] transition-colors duration-200 hover:border-[#B88632] hover:text-[#B88632] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632] min-[360px]:w-9 sm:h-auto sm:min-h-[42px] sm:w-auto sm:flex-1 sm:px-2.5 sm:py-2 xl:px-3"
          >
            <Eye className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">View</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={downloadState === 'downloading'}
            className="font-sans-ui flex h-9 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-[#B88632] bg-[#B88632] px-1.5 text-[11px] font-medium whitespace-nowrap text-[#FFFFFF] transition-colors duration-200 hover:border-[#9E7024] hover:bg-[#9E7024] disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632] min-[360px]:gap-1.5 min-[360px]:px-2 sm:h-auto sm:min-h-[42px] sm:px-2.5 sm:py-2 sm:text-xs xl:px-3"
          >
            {downloadState === 'downloading' ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
            ) : downloadState === 'done' ? (
              <Check className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Download className="h-3.5 w-3.5 shrink-0" />
            )}
            <span className="truncate">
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
  const [currentPage, setCurrentPage] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const isFirstMountRef = useRef(true);
  const pendingScrollRef = useRef(false);

  const orderedWallpapers = useMemo(() => getOrderedWallpapers(wallpapers), []);
  const categoryCounts = useMemo(() => getCategoryCounts(orderedWallpapers), [orderedWallpapers]);

  const filteredWallpapers = useMemo(
    () => filterWallpapersByCategory(orderedWallpapers, selectedCategory),
    [orderedWallpapers, selectedCategory],
  );

  const {
    items: paginatedWallpapers,
    currentPage: safeCurrentPage,
    totalPages,
  } = useMemo(
    () => paginateWallpapers(filteredWallpapers, currentPage, WALLPAPERS_PER_PAGE),
    [filteredWallpapers, currentPage],
  );

  const paginationTokens = useMemo(
    () => getPaginationRange(safeCurrentPage, totalPages),
    [safeCurrentPage, totalPages],
  );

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

  const scrollToGalleryTop = useCallback(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sectionTop = sectionEl.getBoundingClientRect().top + window.scrollY;
    // Stay strictly at or below the gallery section top so we never scroll into the hero
    const targetTop = Math.max(0, sectionTop);

    if (Math.abs(window.scrollY - targetTop) <= 8) return;

    window.scrollTo({
      top: targetTop,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  // Scroll to gallery top after React commits new page/category DOM, then notify parent
  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }

    let rafId = 0;
    if (pendingScrollRef.current) {
      pendingScrollRef.current = false;
      rafId = window.requestAnimationFrame(() => {
        scrollToGalleryTop();
      });
    }

    onCategoryChange?.();

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [selectedCategory, safeCurrentPage, onCategoryChange, scrollToGalleryTop]);

  const handleSelectCategory = useCallback(
    (category: WallpaperFilterCategory) => {
      const categoryChanged = category !== selectedCategory;
      const pageChanged = safeCurrentPage !== 1;
      setIsDropdownOpen(false);

      if (categoryChanged || pageChanged) {
        pendingScrollRef.current = true;
        setSelectedCategory(category);
        setCurrentPage(1);
      } else {
        scrollToGalleryTop();
      }
    },
    [selectedCategory, safeCurrentPage, scrollToGalleryTop],
  );

  const handlePageChange = useCallback(
    (nextPage: number) => {
      const clamped = Math.min(Math.max(1, nextPage), totalPages);
      if (clamped === safeCurrentPage) return;
      pendingScrollRef.current = true;
      setCurrentPage(clamped);
    },
    [safeCurrentPage, totalPages],
  );

  const selectedCount = categoryCounts.get(selectedCategory) ?? 0;

  return (
    <section
      ref={sectionRef}
      id="wallpapers-gallery"
      aria-labelledby="gallery-heading"
      className="relative z-10 min-h-[100dvh] w-full bg-[#FFFFFF] px-3 pt-[72px] pb-16 sm:px-6 sm:pt-24 sm:pb-20 lg:px-8 lg:pb-24"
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
        {paginatedWallpapers.length > 0 ? (
          <>
            <div className="gallery-grid-reveal mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 md:grid-cols-3 md:gap-6 lg:grid-cols-4 lg:gap-7">
              {paginatedWallpapers.map((wallpaper) => (
                <WallpaperCard
                  key={`${wallpaper.id}-${wallpaper.image}`}
                  wallpaper={wallpaper}
                  onPreview={onPreview}
                />
              ))}
            </div>

            {/* Pagination Bar */}
            <nav
              aria-label="Wallpaper gallery pagination"
              className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#EEEEEE] pt-8 sm:mt-14 sm:flex-row"
            >
              <p className="font-sans-ui text-xs text-[#777777] tabular-nums sm:text-sm">
                Page <span className="font-semibold text-[#171717]">{safeCurrentPage}</span> of{' '}
                <span className="font-semibold text-[#171717]">{totalPages}</span>
              </p>

              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => handlePageChange(safeCurrentPage - 1)}
                  disabled={safeCurrentPage <= 1}
                  aria-label="Previous page"
                  className="font-sans-ui flex min-h-[42px] cursor-pointer items-center gap-1 rounded-lg border border-[#EEEEEE] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium whitespace-nowrap text-[#222222] transition-colors duration-200 hover:border-[#B88632] hover:text-[#B88632] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#EEEEEE] disabled:hover:text-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632]"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-1 sm:gap-1.5">
                  {paginationTokens.map((token, idx) =>
                    token === 'ellipsis' ? (
                      <span
                        key={`ellipsis-${idx}`}
                        aria-hidden="true"
                        className="font-sans-ui flex h-[42px] w-8 items-center justify-center text-xs text-[#777777]"
                      >
                        ...
                      </span>
                    ) : (
                      <button
                        key={token}
                        type="button"
                        onClick={() => handlePageChange(token)}
                        aria-label={`Page ${token}`}
                        aria-current={token === safeCurrentPage ? 'page' : undefined}
                        className={`font-sans-ui flex h-[42px] min-w-[42px] cursor-pointer items-center justify-center rounded-lg border px-3 text-xs font-medium tabular-nums transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632] ${
                          token === safeCurrentPage
                            ? 'border-[#B88632] bg-[#B88632] text-[#FFFFFF] shadow-[0_4px_14px_rgba(184,134,50,0.24)]'
                            : 'border-[#EEEEEE] bg-[#FFFFFF] text-[#222222] hover:border-[#B88632] hover:text-[#B88632]'
                        }`}
                      >
                        {token}
                      </button>
                    ),
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handlePageChange(safeCurrentPage + 1)}
                  disabled={safeCurrentPage >= totalPages}
                  aria-label="Next page"
                  className="font-sans-ui flex min-h-[42px] cursor-pointer items-center gap-1 rounded-lg border border-[#EEEEEE] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium whitespace-nowrap text-[#222222] transition-colors duration-200 hover:border-[#B88632] hover:text-[#B88632] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#EEEEEE] disabled:hover:text-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88632]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </nav>
          </>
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
