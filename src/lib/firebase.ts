import { initializeApp } from 'firebase/app';
import { getDatabase, ref, get, child } from 'firebase/database';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Custom types based on the sample data structure
export interface SeriesBadge {
  status: string;
  currentEpisode?: string;
  quality?: string;
  type: string;
}

export interface Series {
  // Accept both numeric IDs and Firebase push IDs (strings)
  seriesId: string | number;
  title: string;
  image: string;
  topMovies: boolean;
  popularToday: boolean;
  genres: string[];
  season: string;
  country: string;
  badges: SeriesBadge[];
  description: string;
  createdAt: string;
  updatedAt: string;
  // Computed at runtime: max(series.updatedAt, latest related episode update)
  lastUpdatedAt?: string | number;
  // Computed at runtime: latest episode number from episodes list
  latestEpisodeNumber?: string;
}

export interface VideoServer {
  serverId: number;
  serverName: string;
  videoURL: string;
  default: boolean;
}

export interface Episode {
  // Accept both numeric IDs and Firebase push IDs (strings)
  episodeId: string | number;
  seriesId: string | number;
  episodeNumber: string;
  videoServer: VideoServer[];
  createdAt: string;
  updatedAt: string;
}

export interface SiteInfo {
  name: string;
  description: string;
  logo: string;
  favicon: string;
  url: string;
  keywords: string[];
  author: string;
  copyright: string;
}

export interface Socials {
  facebook: string;
  twitter: string;
  instagram: string;
  youtube: string;
}

// Cache for Firebase data to improve performance
const cache = new Map<string, { data: any; timestamp: number }>();
const pendingRequests = new Map<string, Promise<any>>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// Helper function to get cached data or fetch fresh data
const getCachedData = async <T>(key: string, fetchFn: () => Promise<T>): Promise<T> => {
  const cached = cache.get(key);
  const now = Date.now();

  if (cached && (now - cached.timestamp) < CACHE_DURATION) {
    return cached.data as T;
  }

  if (pendingRequests.has(key)) {
    return pendingRequests.get(key) as Promise<T>;
  }

  const promise = fetchFn().then(data => {
    cache.set(key, { data, timestamp: Date.now() });
    pendingRequests.delete(key);
    return data;
  }).catch(err => {
    pendingRequests.delete(key);
    throw err;
  });

  pendingRequests.set(key, promise);
  return promise;
};

// Firebase service functions
export const fetchSiteInfo = async (): Promise<SiteInfo> => {
  return getCachedData('site', async () => {
    const dbRef = ref(database);
    const snapshot = await get(child(dbRef, 'site'));
    if (snapshot.exists()) {
      return snapshot.val();
    }
    throw new Error('Site info not found');
  });
};

export const fetchSocials = async (): Promise<Socials> => {
  return getCachedData('socials', async () => {
    const dbRef = ref(database);
    const snapshot = await get(child(dbRef, 'socials'));
    if (snapshot.exists()) {
      return snapshot.val();
    }
    throw new Error('Socials not found');
  });
};

export const fetchAllSeries = async (): Promise<Series[]> => {
  return getCachedData('allSeries', async () => {
    const dbRef = ref(database);
    const snapshot = await get(child(dbRef, 'entities/series'));
    let seriesList: Series[] = [];
    if (snapshot.exists()) {
      const raw = snapshot.val() as Record<string, any>;
      // Include the Firebase key as seriesId when missing
      seriesList = Object.entries(raw).map(([key, value]) => ({
        seriesId: value?.seriesId ?? key,
        ...value,
      }));
    }
    
    // Globally hydrate latestEpisodeNumber here so it's always synced directly from DB
    try {
      const episodesData = await fetchAllEpisodes();
      const latestEpisodeNumberBySeriesId = new Map<string, number>();
      for (const episode of episodesData) {
        const id = String(episode.seriesId);
        const num = parseInt(episode.episodeNumber) || 0;
        const prev = latestEpisodeNumberBySeriesId.get(id) ?? 0;
        if (num > prev) {
          latestEpisodeNumberBySeriesId.set(id, num);
        }
      }
      
      seriesList = seriesList.map(s => ({
        ...s,
        latestEpisodeNumber: latestEpisodeNumberBySeriesId.get(String(s.seriesId))?.toString() || s.badges?.[0]?.currentEpisode || undefined,
      }));
    } catch (err) {
      console.error('Error hydrating latest episodes', err);
    }
    
    return seriesList;
  });
};

export const fetchAllEpisodes = async (): Promise<Episode[]> => {
  return getCachedData('allEpisodes', async () => {
    const dbRef = ref(database);
    const snapshot = await get(child(dbRef, 'entities/episodes'));
    if (snapshot.exists()) {
      const raw = snapshot.val() as Record<string, any>;
      return Object.entries(raw).map(([key, value]) => ({
        episodeId: value?.episodeId ?? key,
        ...value,
      })) as Episode[];
    }
    return [];
  });
};

export const fetchSeriesByType = async (type: 'topMovies' | 'popularToday'): Promise<Series[]> => {
  return getCachedData(`seriesByType_${type}`, async () => {
    const allSeries = await fetchAllSeries();
    return allSeries.filter(series => series[type] === true);
  });
};

export const fetchSeriesById = async (seriesId: string | number): Promise<Series | null> => {
  return getCachedData(`series_${seriesId}`, async () => {
    const dbRef = ref(database);
    const snapshot = await get(child(dbRef, `entities/series/${seriesId}`));
    if (snapshot.exists()) {
      const value = snapshot.val();
      return { seriesId, ...value } as Series;
    }
    return null;
  });
};

// Optimized function to fetch episodes by series - uses Firebase query instead of client-side filtering
export const fetchEpisodesBySeries = async (seriesId: string | number): Promise<Episode[]> => {
  return getCachedData(`episodes_${seriesId}`, async () => {
    const episodes = await fetchAllEpisodes();
    // Compare by string to support both numeric and string IDs
    const target = String(seriesId);
    return episodes.filter(ep => String(ep.seriesId) === target);
  });
};

export const fetchEpisodeById = async (episodeId: string | number): Promise<Episode | null> => {
  const dbRef = ref(database);
  const snapshot = await get(child(dbRef, `entities/episodes/${episodeId}`));
  if (snapshot.exists()) {
    const value = snapshot.val();
    return { episodeId, ...value } as Episode;
  }
  return null;
};

// Helper function to generate URL slug from series or episode title
export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[[\]]/g, '')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
};

// Helper to create episode link
export const createEpisodeLink = (series: Series, episodeNumber: string): string => {
  const seriesSlug = generateSlug(series.title);
  return `/${seriesSlug}-episode-${episodeNumber.toLowerCase()}`;
};

// Optimized function to find series by slug from URL path
export const findSeriesBySlug = async (urlPath: string): Promise<Series | null> => {
  const allSeries = await fetchAllSeries();

  // Try to find series by matching slug in the URL path
  let matchingSeries = allSeries.find(series => {
    const seriesSlug = generateSlug(series.title);
    return urlPath.includes(seriesSlug);
  });

  // If no exact match, try partial matching for better flexibility
  if (!matchingSeries) {
    matchingSeries = allSeries.find(series => {
      const seriesSlug = generateSlug(series.title);
      const urlParts = urlPath.toLowerCase().split('-');
      const slugParts = seriesSlug.split('-');

      // Check if at least 2 words match
      const matchingParts = slugParts.filter(part =>
        urlParts.some(urlPart => urlPart.includes(part) || part.includes(urlPart))
      );

      return matchingParts.length >= 2;
    });
  }

  if (matchingSeries) {
    return matchingSeries;
  }

  // Fallback: if URL contains episode pattern but no series match, return first series
  const episodeMatch = urlPath.match(/episode-(\d+)/i);
  if (episodeMatch && allSeries.length > 0) {
    return allSeries[0];
  }

  return null;
};

