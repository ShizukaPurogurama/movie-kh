export const cn = (...classes) => classes.filter(Boolean).join(' ');

export const safeArray = (value) => (Array.isArray(value) ? value : []);

export const toCollectionArray = (value) =>
  Object.entries(value ?? {}).map(([id, entry]) => ({
    id,
    ...entry,
  }));

export const averageRating = (ratingsMap) => {
  const values = Object.values(ratingsMap ?? {}).map((entry) => Number(entry?.value ?? 0));
  if (!values.length) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
};

export const formatCompactNumber = (value) =>
  new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value ?? 0);

export const formatRelativeTime = (value) => {
  if (!value) {
    return 'Just now';
  }

  const timestamp = new Date(value).getTime();
  const delta = Math.round((timestamp - Date.now()) / 1000);
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const intervals = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];

  for (const [label, seconds] of intervals) {
    if (Math.abs(delta) >= seconds || label === 'minute') {
      return formatter.format(Math.round(delta / seconds), label);
    }
  }

  return 'Just now';
};

export const makeId = (prefix = 'item') =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const slugify = (value = '') =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export const sortByDateDesc = (items, field = 'releaseAt') =>
  [...items].sort((first, second) => new Date(second[field] ?? 0) - new Date(first[field] ?? 0));

export const getEpisodeList = (video, episodesMap) => {
  const episodeEntries = Object.entries(episodesMap?.[video?.id] ?? {})
    .map(([id, episode]) => ({
      id,
      ...episode,
    }))
    .sort((first, second) => Number(first.number ?? 0) - Number(second.number ?? 0));

  if (episodeEntries.length) {
    return episodeEntries;
  }

  if (video?.streamUrl) {
    return [
      {
        id: 'feature',
        title: video.title,
        number: 1,
        description: video.shortDescription || video.description,
        streamUrl: video.streamUrl,
        qualities: video.qualities ?? {},
        duration: video.duration,
      },
    ];
  }

  return [];
};

export const getVideoHref = (videoId) => `/titles/${videoId}`;
export const getWatchHref = (videoId, episodeId) =>
  episodeId ? `/watch/${videoId}/${episodeId}` : `/watch/${videoId}`;

export const parseCsv = (value = '') =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export const joinCsv = (items) => safeArray(items).join(', ');

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export const isHttpUrl = (value = '') => {
  try {
    const parsedUrl = new URL(value);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
  } catch {
    return false;
  }
};

export const getImageUrlError = (value = '') => {
  if (!value.trim()) {
    return 'Image URL is required.';
  }

  if (!isHttpUrl(value)) {
    return 'Enter a valid http or https image URL.';
  }

  if (/\.(mp4|webm|mov|m3u8)(\?|$)/i.test(value)) {
    return 'This URL looks like a video file, not an image.';
  }

  return '';
};

export const getVideoUrlError = (value = '') => {
  if (!value.trim()) {
    return 'Video URL is required.';
  }

  if (!isHttpUrl(value)) {
    return 'Enter a valid http or https video URL.';
  }

  return '';
};

export const getOptionalUrlError = (value = '', label = 'URL') => {
  if (!value.trim()) {
    return '';
  }

  return isHttpUrl(value) ? '' : `Enter a valid http or https ${label.toLowerCase()}.`;
};
