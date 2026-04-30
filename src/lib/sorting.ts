import type { Series } from './firebase';

export const toTimestamp = (value: unknown): number => {
  if (typeof value === 'number' && Number.isFinite(value)) {
    // Support both seconds and milliseconds timestamps
    return value < 1_000_000_000_000 ? value * 1000 : value;
  }

  if (value instanceof Date) {
    return value.getTime();
  }

  if (typeof value !== 'string') {
    return 0;
  }

  const normalized = value.trim();
  if (!normalized) {
    return 0;
  }

  // Numeric timestamps as strings
  const numeric = Number(normalized);
  if (Number.isFinite(numeric)) {
    return numeric < 1_000_000_000_000 ? numeric * 1000 : numeric;
  }

  // ISO and browser-native supported date strings
  const parsedNative = Date.parse(normalized);
  if (!Number.isNaN(parsedNative)) {
    return parsedNative;
  }

  // Fallback for "YYYY-MM-DD HH:mm:ss" style values
  const ymd = normalized.match(
    /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2})(?::(\d{1,2})(?::(\d{1,2}))?)?)?$/
  );

  if (ymd) {
    const [, y, m, d, hh = '0', mm = '0', ss = '0'] = ymd;
    return new Date(
      Number(y),
      Number(m) - 1,
      Number(d),
      Number(hh),
      Number(mm),
      Number(ss)
    ).getTime();
  }

  // Fallback for "DD/MM/YYYY, HH:mm:ss" values used in some Firebase records
  const dmy = normalized.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:,?\s+(\d{1,2})(?::(\d{1,2})(?::(\d{1,2}))?)?)?$/
  );

  if (dmy) {
    const [, d, m, y, hh = '0', mm = '0', ss = '0'] = dmy;
    return new Date(
      Number(y),
      Number(m) - 1,
      Number(d),
      Number(hh),
      Number(mm),
      Number(ss)
    ).getTime();
  }

  return 0;
};

const compareSeriesStable = (a: Series, b: Series): number => {
  const titleDiff = (a.title || '').localeCompare(b.title || '', undefined, {
    sensitivity: 'base',
  });

  if (titleDiff !== 0) {
    return titleDiff;
  }

  return String(a.seriesId).localeCompare(String(b.seriesId), undefined, {
    numeric: true,
    sensitivity: 'base',
  });
};

export const compareSeriesByTitleAsc = (a: Series, b: Series): number => compareSeriesStable(a, b);

export const compareSeriesByUpdatedDesc = (a: Series, b: Series): number => {
  const bUpdated = toTimestamp(b.lastUpdatedAt ?? b.updatedAt);
  const aUpdated = toTimestamp(a.lastUpdatedAt ?? a.updatedAt);
  const diff = bUpdated - aUpdated;
  if (diff !== 0) {
    return diff;
  }

  return compareSeriesStable(a, b);
};

export const compareSeriesByUpdatedAsc = (a: Series, b: Series): number => {
  const aUpdated = toTimestamp(a.lastUpdatedAt ?? a.updatedAt);
  const bUpdated = toTimestamp(b.lastUpdatedAt ?? b.updatedAt);
  const diff = aUpdated - bUpdated;
  if (diff !== 0) {
    return diff;
  }

  return compareSeriesStable(a, b);
};

export const compareSeriesByCreatedDesc = (a: Series, b: Series): number => {
  const diff = toTimestamp(b.createdAt) - toTimestamp(a.createdAt);
  if (diff !== 0) {
    return diff;
  }

  return compareSeriesStable(a, b);
};

