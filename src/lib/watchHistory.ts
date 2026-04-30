export interface ViewedSeries {
  id: string;
  title: string;
  slug: string;
  thumbnail: string;
  timestamp: number;
}

const WATCH_HISTORY_STORAGE_KEY = 'anime_history';
const WATCH_HISTORY_TTL_MS = 2 * 24 * 60 * 60 * 1000;
const MAX_WATCH_HISTORY_ITEMS = 10;

const isValidHistoryItem = (value: unknown): value is ViewedSeries => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const item = value as Record<string, unknown>;

  return (
    typeof item.id === 'string' &&
    typeof item.title === 'string' &&
    typeof item.slug === 'string' &&
    typeof item.thumbnail === 'string' &&
    typeof item.timestamp === 'number'
  );
};

const readStoredHistory = () => {
  if (typeof window === 'undefined') {
    return [];
  }

  const rawValue = window.localStorage.getItem(WATCH_HISTORY_STORAGE_KEY);

  if (!rawValue) {
    return [];
  }

  try {
    const parsedValue = JSON.parse(rawValue);

    if (!Array.isArray(parsedValue)) {
      window.localStorage.removeItem(WATCH_HISTORY_STORAGE_KEY);
      return [];
    }

    const now = Date.now();
    const validHistory = parsedValue
      .filter(isValidHistoryItem)
      .filter((item) => now - item.timestamp < WATCH_HISTORY_TTL_MS)
      .slice(0, MAX_WATCH_HISTORY_ITEMS);

    if (validHistory.length !== parsedValue.length) {
      window.localStorage.setItem(WATCH_HISTORY_STORAGE_KEY, JSON.stringify(validHistory));
    }

    return validHistory;
  } catch {
    window.localStorage.removeItem(WATCH_HISTORY_STORAGE_KEY);
    return [];
  }
};

export const getWatchHistory = () => readStoredHistory();

export const saveWatchHistoryEntry = (entry: ViewedSeries) => {
  if (typeof window === 'undefined') {
    return;
  }

  const existingHistory = readStoredHistory().filter((item) => item.id !== entry.id);
  const nextHistory = [entry, ...existingHistory].slice(0, MAX_WATCH_HISTORY_ITEMS);

  window.localStorage.setItem(WATCH_HISTORY_STORAGE_KEY, JSON.stringify(nextHistory));
};

export const clearWatchHistory = () => {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(WATCH_HISTORY_STORAGE_KEY);
};
