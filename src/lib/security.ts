const DEFAULT_ALLOWED_VIDEO_HOSTS = [
  'www.dailymotion.com',
  'dailymotion.com',
  'geo.dailymotion.com',
  'dai.ly',
  'streamtape.com',
  'www.streamtape.com',
  'tpead.net',
  'www.tpead.net',
];

const DAILYMOTION_EMBED_PARAMS = {
  autoplay: '1',
  'queue-enable': 'false',
  'sharing-enable': 'false',
  'ui-logo': 'false',
  fullscreen: '1',
  api: 'postMessage',
};

const parseHostList = (value: string | undefined, fallback: string[]) => {
  if (!value) {
    return fallback;
  }

  return value
    .split(',')
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
};

const buildDailymotionEmbedUrl = (videoId: string, hostname = 'www.dailymotion.com') => {
  const trimmedVideoId = videoId.trim();

  if (!/^[a-zA-Z0-9]+$/.test(trimmedVideoId)) {
    return null;
  }

  const embedUrl = new URL(`https://${hostname}/embed/video/${trimmedVideoId}`);

  Object.entries(DAILYMOTION_EMBED_PARAMS).forEach(([key, value]) => {
    embedUrl.searchParams.set(key, value);
  });

  return embedUrl.toString();
};

export const getSafeVideoEmbedUrl = (rawUrl: string) => {
  if (!rawUrl?.trim()) {
    return null;
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    return null;
  }

  if (parsedUrl.protocol !== 'https:') {
    return null;
  }

  const allowedVideoHosts = parseHostList(
    import.meta.env.VITE_ALLOWED_VIDEO_HOSTS,
    DEFAULT_ALLOWED_VIDEO_HOSTS
  );

  const hostname = parsedUrl.hostname.toLowerCase();

  if (!allowedVideoHosts.includes(hostname)) {
    return null;
  }

  if (hostname === 'dai.ly') {
    const videoId = parsedUrl.pathname.split('/').filter(Boolean)[0];
    return videoId ? buildDailymotionEmbedUrl(videoId) : null;
  }

  if (hostname === 'www.dailymotion.com' || hostname === 'dailymotion.com') {
    const [, firstSegment, secondSegment, thirdSegment] = parsedUrl.pathname.split('/');

    if (firstSegment === 'video' && secondSegment) {
      return buildDailymotionEmbedUrl(secondSegment);
    }

    if (firstSegment === 'embed' && secondSegment === 'video' && thirdSegment) {
      return buildDailymotionEmbedUrl(thirdSegment);
    }
  }

  if (hostname === 'geo.dailymotion.com' && parsedUrl.pathname === '/player.html') {
    const videoId = parsedUrl.searchParams.get('video');
    return videoId ? buildDailymotionEmbedUrl(videoId, 'geo.dailymotion.com') : null;
  }

  if (hostname === 'streamtape.com' || hostname === 'www.streamtape.com') {
    const pathParts = parsedUrl.pathname.split('/').filter(Boolean);
    if (pathParts[0] === 'e' && pathParts[1]) {
      return parsedUrl.toString();
    }
    if (pathParts[0] === 'v' && pathParts[1]) {
      const videoId = pathParts[1];
      return `https://${hostname}/e/${videoId}/`;
    }
    return null;
  }

  return parsedUrl.toString();
};
