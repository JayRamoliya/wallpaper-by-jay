export const WALLPAPER_CATEGORIES = [
  'All Wallpapers',
  'Ram',
  'Hanuman',
  'Krishna',
  'Shiv',
  'Ganesh',
  'Durga',
  'Shrinathji',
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
    category: 'Hanuman',
    image: '/wallpapers/3.jpg',
  },
  {
    id: 'RJ004',
    category: 'Hanuman',
    image: '/wallpapers/4.jpg',
  },
  {
    id: 'RJ005',
    category: 'Krishna',
    image: '/wallpapers/5.jpg',
  },
  {
    id: 'RJ006',
    category: 'Shiv',
    image: '/wallpapers/6.jpg',
  },
  {
    id: 'RJ007',
    category: 'Krishna',
    image: '/wallpapers/7.jpg',
  },
  {
    id: 'RJ008',
    category: 'Krishna',
    image: '/wallpapers/8.jpg',
  },
  {
    id: 'RJ009',
    category: 'Hanuman',
    image: '/wallpapers/9.jpg',
  },
  {
    id: 'RJ010',
    category: 'Hanuman',
    image: '/wallpapers/10.jpg',
  },
  {
    id: 'RJ011',
    category: 'Hanuman',
    image: '/wallpapers/11.jpg',
  },
  {
    id: 'RJ012',
    category: 'Krishna',
    image: '/wallpapers/12.jpg',
  },
  {
    id: 'RJ013',
    category: 'Shrinathji',
    image: '/wallpapers/13.jpg',
  },
  {
    id: 'RJ014',
    category: 'Krishna',
    image: '/wallpapers/14.jpg',
  },
  {
    id: 'RJ015',
    category: 'Krishna',
    image: '/wallpapers/15.jpg',
  },
  {
    id: 'RJ016',
    category: 'Krishna',
    image: '/wallpapers/16.jpg',
  },
  {
    id: 'RJ017',
    category: 'Krishna',
    image: '/wallpapers/17.jpg',
  },
  {
    id: 'RJ018',
    category: 'Shrinathji',
    image: '/wallpapers/18.jpg',
  },
  {
    id: 'RJ019',
    category: 'Krishna',
    image: '/wallpapers/19.jpg',
  },
  {
    id: 'RJ020',
    category: 'Krishna',
    image: '/wallpapers/20.jpg',
  },
  {
    id: 'RJ021',
    category: 'Krishna',
    image: '/wallpapers/21.jpg',
  },
  {
    id: 'RJ022',
    category: 'Shiv',
    image: '/wallpapers/22.jpg',
  },
  {
    id: 'RJ023',
    category: 'Shiv',
    image: '/wallpapers/23.jpg',
  },
  {
    id: 'RJ024',
    category: 'Shiv',
    image: '/wallpapers/24.jpg',
  },
  {
    id: 'RJ025',
    category: 'Shiv',
    image: '/wallpapers/25.jpg',
  },
  {
    id: 'RJ026',
    category: 'Krishna',
    image: '/wallpapers/26.jpg',
  },
  {
    id: 'RJ027',
    category: 'Krishna',
    image: '/wallpapers/27.jpg',
  },
  {
    id: 'RJ028',
    category: 'Krishna',
    image: '/wallpapers/28.jpg',
  },
  {
    id: 'RJ029',
    category: 'Krishna',
    image: '/wallpapers/29.jpg',
  },
  {
    id: 'RJ030',
    category: 'Krishna',
    image: '/wallpapers/30.jpg',
  },
  {
    id: 'RJ031',
    category: 'Krishna',
    image: '/wallpapers/31.jpg',
  },
  {
    id: 'RJ032',
    category: 'Krishna',
    image: '/wallpapers/32.jpg',
  },
  {
    id: 'RJ033',
    category: 'Krishna',
    image: '/wallpapers/33.jpg',
  },
  {
    id: 'RJ034',
    category: 'Krishna',
    image: '/wallpapers/34.jpg',
  },
  {
    id: 'RJ035',
    category: 'Krishna',
    image: '/wallpapers/35.jpg',
  },
  {
    id: 'RJ036',
    category: 'Krishna',
    image: '/wallpapers/36.jpg',
  },
  {
    id: 'RJ037',
    category: 'Krishna',
    image: '/wallpapers/37.jpg',
  },
  {
    id: 'RJ038',
    category: 'Krishna',
    image: '/wallpapers/38.jpg',
  },
  {
    id: 'RJ039',
    category: 'Krishna',
    image: '/wallpapers/39.jpg',
  },
  {
    id: 'RJ040',
    category: 'Krishna',
    image: '/wallpapers/40.jpg',
  },
  {
    id: 'RJ041',
    category: 'Krishna',
    image: '/wallpapers/41.jpg',
  },
  {
    id: 'RJ042',
    category: 'Krishna',
    image: '/wallpapers/42.jpg',
  },
  {
    id: 'RJ043',
    category: 'Krishna',
    image: '/wallpapers/43.jpg',
  },
  {
    id: 'RJ044',
    category: 'Krishna',
    image: '/wallpapers/44.jpg',
  },
  {
    id: 'RJ045',
    category: 'Krishna',
    image: '/wallpapers/45.jpg',
  },
  {
    id: 'RJ046',
    category: 'Krishna',
    image: '/wallpapers/46.jpg',
  },
  {
    id: 'RJ047',
    category: 'Krishna',
    image: '/wallpapers/47.jpg',
  },
  {
    id: 'RJ048',
    category: 'Krishna',
    image: '/wallpapers/48.jpg',
  },
  {
    id: 'RJ049',
    category: 'Krishna',
    image: '/wallpapers/49.jpg',
  },
  {
    id: 'RJ050',
    category: 'Krishna',
    image: '/wallpapers/50.jpg',
  },
  {
    id: 'RJ051',
    category: 'Krishna',
    image: '/wallpapers/51.jpg',
  },
  {
    id: 'RJ052',
    category: 'Krishna',
    image: '/wallpapers/52.jpg',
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
