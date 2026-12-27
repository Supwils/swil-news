/**
 * How much of the archive a build prerenders.
 *
 * Every deploy rebuilds each prerendered page and Vercel packages them one by
 * one, so prerendering the whole archive made the daily deploy grow with it.
 * Pages older than this window render on their first visit and stay cached until
 * the next deploy. They keep their URL, search record and sitemap entry.
 */
export const PRERENDER_DAYS = 30;

const DAY_MS = 86_400_000;

/**
 * Keeps the items dated within `days` days of the newest one, that day included.
 *
 * Counted from the newest item rather than from today, so a paused pipeline or
 * an old checkout still prerenders a full window.
 */
export function withinPrerenderWindow<T>(
  items: T[],
  dateOf: (item: T) => string,
  days: number = PRERENDER_DAYS,
): T[] {
  if (items.length === 0) return [];

  const newest = items.map(dateOf).reduce((a, b) => (a >= b ? a : b));
  const cutoff = new Date(Date.parse(newest) - (days - 1) * DAY_MS).toISOString().slice(0, 10);
  return items.filter((item) => dateOf(item) >= cutoff);
}
