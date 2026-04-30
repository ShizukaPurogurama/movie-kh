import { useState, useEffect } from 'react';
import {
  fetchSiteInfo, fetchSocials, fetchAllSeries,
  fetchAllEpisodes,
  fetchSeriesByType, fetchSeriesById, fetchEpisodesBySeries,
  findSeriesBySlug, SiteInfo, Socials, Series, Episode
} from '../lib/firebase';
import { toTimestamp } from '../lib/sorting';

// Custom hook for site information
export const useSiteInfo = () => {
  const [siteInfo, setSiteInfo] = useState<SiteInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadSiteInfo = async () => {
      try {
        setLoading(true);
        const data = await fetchSiteInfo();
        setSiteInfo(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    loadSiteInfo();
  }, []);

  return { siteInfo, loading, error };
};

// Custom hook for social media links
export const useSocials = () => {
  const [socials, setSocials] = useState<Socials | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadSocials = async () => {
      try {
        setLoading(true);
        const data = await fetchSocials();
        setSocials(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    loadSocials();
  }, []);

  return { socials, loading, error };
};

// Helper function to hydrate series with latest episode number
const hydrateSeriesWithLatestEpisode = async (seriesList: Series[]) => {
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

  return seriesList.map((s) => ({
    ...s,
    latestEpisodeNumber: latestEpisodeNumberBySeriesId.get(String(s.seriesId))?.toString() || s.badges[0]?.currentEpisode || undefined,
  })) as Series[];
};

// Custom hook for fetching popular today series
export const usePopularToday = () => {
  const { series: allSeries, loading, error } = useAllSeries();
  const [series, setSeries] = useState<Series[]>([]);

  useEffect(() => {
    if (!loading) {
      setSeries(allSeries.filter(s => s.popularToday === true));
    }
  }, [allSeries, loading]);

  return { series, loading, error };
};

// Custom hook for fetching top movies
export const useTopMovies = () => {
  const { series: allSeries, loading, error } = useAllSeries();
  const [movies, setMovies] = useState<Series[]>([]);

  useEffect(() => {
    if (!loading) {
      setMovies(allSeries.filter(s => s.topMovies === true));
    }
  }, [allSeries, loading]);

  return { movies, loading, error };
};

// Custom hook for fetching all series
export const useAllSeries = () => {
  const [series, setSeries] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadAllSeries = async () => {
      try {
        setLoading(true);
        const [seriesData, episodesData] = await Promise.all([
          fetchAllSeries(),
          fetchAllEpisodes(),
        ]);

        const latestEpisodeUpdateBySeriesId = new Map<string, number>();
        for (const episode of episodesData) {
          const id = String(episode.seriesId);
          const ts = toTimestamp(episode.updatedAt);
          const prev = latestEpisodeUpdateBySeriesId.get(id) ?? 0;
          if (ts > prev) {
            latestEpisodeUpdateBySeriesId.set(id, ts);
          }
        }

        // Also compute the latest episode number
        const latestEpisodeNumberBySeriesId = new Map<string, number>();
        for (const episode of episodesData) {
          const id = String(episode.seriesId);
          const num = parseInt(episode.episodeNumber) || 0;
          const prev = latestEpisodeNumberBySeriesId.get(id) ?? 0;
          if (num > prev) {
            latestEpisodeNumberBySeriesId.set(id, num);
          }
        }

        const merged = seriesData.map((s) => {
          const seriesUpdated = toTimestamp(s.updatedAt);
          const episodeUpdated = latestEpisodeUpdateBySeriesId.get(String(s.seriesId)) ?? 0;
          const effective = Math.max(seriesUpdated, episodeUpdated);
          return {
            ...s,
            lastUpdatedAt: effective || s.updatedAt,
            latestEpisodeNumber: latestEpisodeNumberBySeriesId.get(String(s.seriesId))?.toString() || s.badges[0]?.currentEpisode || undefined,
          } as Series;
        });

        setSeries(merged);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    loadAllSeries();
  }, []);

  return { series, loading, error };
};

// Custom hook for fetching a specific series by ID
export const useSeriesById = (seriesId: string | number) => {
  const [series, setSeries] = useState<Series | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadSeriesData = async () => {
      try {
        setLoading(true);
        // Fetch series data and episodes in parallel for better performance
        const [seriesData, episodesData] = await Promise.all([
          fetchSeriesById(seriesId),
          fetchEpisodesBySeries(seriesId)
        ]);

        let hydratedSeries = seriesData;
        if (seriesData && episodesData.length > 0) {
          const maxNum = Math.max(...episodesData.map(ep => parseInt(ep.episodeNumber) || 0));
          if (maxNum > 0) {
            hydratedSeries = {
              ...seriesData,
              latestEpisodeNumber: maxNum.toString()
            };
          }
        }

        setSeries(hydratedSeries);
        setEpisodes(episodesData);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    if (seriesId) {
      loadSeriesData();
    }
  }, [seriesId]);

  return { series, episodes, loading, error };
};

// Optimized hook for episode page that reduces Firebase calls
export const useEpisodePageData = (urlPath: string) => {
  const [series, setSeries] = useState<Series | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [recommendedSeries, setRecommendedSeries] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loadEpisodePageData = async () => {
      try {
        setLoading(true);
        setNotFound(false);

        // Find the series based on URL path
        const matchingSeries = await findSeriesBySlug(urlPath);

        if (matchingSeries) {
          // Fetch series episodes and all series for recommendations in parallel
          const [episodesData, allSeriesData] = await Promise.all([
            fetchEpisodesBySeries(matchingSeries.seriesId),
            fetchAllSeries()
          ]);

          let hydratedSeries = matchingSeries;
          if (episodesData.length > 0) {
            const maxNum = Math.max(...episodesData.map(ep => parseInt(ep.episodeNumber) || 0));
            if (maxNum > 0) {
              hydratedSeries = {
                ...matchingSeries,
                latestEpisodeNumber: maxNum.toString()
              };
            }
          }

          setSeries(hydratedSeries);
          setEpisodes(episodesData);

          // Need to hydrate recommended series with latest episodes as well
          const hydratedRecommended = await hydrateSeriesWithLatestEpisode(allSeriesData);

          // Get newest series (excluding current one)
          const recommended = hydratedRecommended
            .filter(s => s.seriesId !== matchingSeries.seriesId)
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 8);
          setRecommendedSeries(recommended);
        } else {
          // If no series found, redirect to home by setting notFound flag
          console.log("No matching series found for URL:", urlPath);
          setNotFound(true);
          setSeries(null);
          setEpisodes([]);
          setRecommendedSeries([]);
          setError(new Error(`Series not found for URL: ${urlPath}`));
        }
      } catch (err) {
        console.error("Error loading episode page data:", err);
        setError(err as Error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    if (urlPath) {
      loadEpisodePageData();
    }
  }, [urlPath]);

  return { series, episodes, recommendedSeries, loading, error, notFound };
};
