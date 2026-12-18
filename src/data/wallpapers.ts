export const WALLPAPER_CATEGORIES = [
  'All Wallpapers',
  'Ram',
  'Hanuman',
  'Krishna',
  'Shiv',
  'Ganesh',
  'Durga',
  'Other',
] as const;

export type WallpaperCategory = Exclude<(typeof WALLPAPER_CATEGORIES)[number], 'All Wallpapers'>;
export type WallpaperFilterCategory = (typeof WALLPAPER_CATEGORIES)[number];

export interface WallpaperItem {
  id: string;
  category: string;
  /** Original full-resolution image path used in fullscreen preview and downloads */
  image: string;
  /** Optional compressed/resized thumbnail path for gallery cards (falls back to `image`) */
  thumbnail?: string;
}

export const WALLPAPERS_PER_PAGE = 12;

/**
 * Manual Wallpaper Registry
 *
 * How to add a new wallpaper:
 * 1. Place your high-resolution image inside `public/wallpapers/` (e.g. `public/wallpapers/5.jpg`).
 * 2. Append a new entry object at the bottom below with a unique `id`, `category`, and `image`.
 * 3. Newly appended entries automatically appear first in the gallery.
 */
export const wallpapers: WallpaperItem[] = [
  {
    id: 'RJ001',
    category: 'Hanuman',
    image: '/wallpapers/1.jpg',
  },
  {
    id: 'RJ002',
    category: 'Hanuman',
    image: '/wallpapers/2.jpg',
  },
  {
    id: 'RJ003',
    category: 'Krishna',
    image: '/wallpapers/3.jpg',
  },
  {
    id: 'RJ004',
    category: 'Krishna',
    image: '/wallpapers/4.jpg',
  },
  {
    id: 'RJ005',
    category: 'Krishna',
    image: '/wallpapers/5.jpg',
  },
  {
    id: 'RJ006',
    category: 'Krishna',
    image: '/wallpapers/6.jpg',
  },
  {
    id: 'RJ007',
    category: 'Krishna',
    image: '/wallpapers/7.jpg',
  },
  {
    id: 'RJ007',
    category: 'Krishna',
    image: '/wallpapers/8.jpg',
  },
  {
    id: 'RJ007',
    category: 'Hanuman',
    image: '/wallpapers/9.jpg',
  },
  {
    id: 'RJ007',
    category: 'Hanuman',
    image: '/wallpapers/10.jpg',
  },
  {
    id: 'RJ007',
    category: 'Shiv',
    image: '/wallpapers/11.jpg',
  },
];

const KNOWN_CATEGORIES = new Set<string>(
  WALLPAPER_CATEGORIES.filter((cat) => cat !== 'All Wallpapers'),
);

/**
 * Returns wallpapers with newest manually appended entries first, based strictly on array order.
 */
export function getOrderedWallpapers(items: readonly WallpaperItem[] = wallpapers): WallpaperItem[] {
  return [...items].reverse();
}

export function getCategoryCounts(items: readonly WallpaperItem[] = wallpapers): Map<string, number> {
  const counts = new Map<string, number>();
  for (const cat of WALLPAPER_CATEGORIES) {
    counts.set(cat, 0);
  }
  counts.set('All Wallpapers', items.length);
  for (const item of items) {
    const targetCategory = KNOWN_CATEGORIES.has(item.category) ? item.category : 'Other';
    counts.set(targetCategory, (counts.get(targetCategory) ?? 0) + 1);
  }
  return counts;
}

export function filterWallpapersByCategory(
  items: readonly WallpaperItem[],
  category: WallpaperFilterCategory,
): WallpaperItem[] {
  if (category === 'All Wallpapers') {
    return [...items];
  }
  if (category === 'Other') {
    return items.filter(
      (item) => item.category === 'Other' || !KNOWN_CATEGORIES.has(item.category),
    );
  }
  return items.filter((item) => item.category === category);
}

export interface PaginatedResult<T> {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
}

export function paginateWallpapers<T>(
  items: readonly T[],
  requestedPage: number,
  pageSize: number = WALLPAPERS_PER_PAGE,
): PaginatedResult<T> {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const startIndex = (currentPage - 1) * pageSize;

  return {
    items: items.slice(startIndex, startIndex + pageSize),
    currentPage,
    totalPages,
    totalItems,
  };
}

export type PaginationToken = number | 'ellipsis';

export function getPaginationRange(currentPage: number, totalPages: number): PaginationToken[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const tokens: PaginationToken[] = [1];

  if (currentPage > 3) {
    tokens.push('ellipsis');
  }

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  for (let page = start; page <= end; page++) {
    tokens.push(page);
  }

  if (currentPage < totalPages - 2) {
    tokens.push('ellipsis');
  }

  tokens.push(totalPages);
  return tokens;
}
