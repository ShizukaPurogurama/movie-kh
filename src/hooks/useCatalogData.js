import { useMemo } from 'react';
import { useRealtimeList } from '@/hooks/useRealtimeList';
import { useRealtimeValue } from '@/hooks/useRealtimeValue';
import { averageRating, getEpisodeList } from '@/lib/utils';

export const useCatalogData = () => {
  const videosQuery = useRealtimeList('videos', { sortField: 'releaseAt', direction: 'desc' });
  const categoriesQuery = useRealtimeList('categories', { sortField: 'name', direction: 'asc' });
  const genresQuery = useRealtimeList('genres', { sortField: 'name', direction: 'asc' });
  const bannersQuery = useRealtimeList('banners', { sortField: 'rank', direction: 'asc' });
  const featuredQuery = useRealtimeValue('featured', {});
  const ratingsQuery = useRealtimeValue('ratings', {});
  const episodesQuery = useRealtimeValue('episodes', {});

  const videos = useMemo(
    () =>
      videosQuery.data.map((video) => {
        const videoRatings = ratingsQuery.data?.[video.id] ?? {};
        const videoEpisodes = getEpisodeList(video, episodesQuery.data);

        return {
          ...video,
          ratingAverage: averageRating(videoRatings),
          ratingCount: Object.keys(videoRatings).length,
          episodeCount: videoEpisodes.length || Number(video.totalEpisodes ?? 0),
        };
      }),
    [episodesQuery.data, ratingsQuery.data, videosQuery.data],
  );

  const categoryLookup = useMemo(
    () => Object.fromEntries(categoriesQuery.data.map((category) => [category.id, category])),
    [categoriesQuery.data],
  );

  const genreLookup = useMemo(
    () => Object.fromEntries(genresQuery.data.map((genre) => [genre.id, genre])),
    [genresQuery.data],
  );

  return {
    videos,
    categories: categoriesQuery.data,
    genres: genresQuery.data,
    banners: bannersQuery.data,
    featured: featuredQuery.data,
    ratings: ratingsQuery.data,
    episodes: episodesQuery.data,
    categoryLookup,
    genreLookup,
    loading:
      videosQuery.loading ||
      categoriesQuery.loading ||
      genresQuery.loading ||
      bannersQuery.loading ||
      featuredQuery.loading,
    error:
      videosQuery.error ||
      categoriesQuery.error ||
      genresQuery.error ||
      bannersQuery.error ||
      featuredQuery.error,
  };
};
