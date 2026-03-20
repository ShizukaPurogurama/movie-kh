import { useMemo } from 'react';
import { useRealtimeValue } from '@/hooks/useRealtimeValue';
import { toCollectionArray } from '@/lib/utils';

export const useUserLibrary = (userId) => {
  const favoritesQuery = useRealtimeValue(`favorites/${userId}`, {}, Boolean(userId));
  const historyQuery = useRealtimeValue(`watchHistory/${userId}`, {}, Boolean(userId));

  const favorites = useMemo(() => toCollectionArray(favoritesQuery.data), [favoritesQuery.data]);
  const watchHistory = useMemo(() => toCollectionArray(historyQuery.data), [historyQuery.data]);

  return {
    favorites,
    watchHistory,
    loading: favoritesQuery.loading || historyQuery.loading,
  };
};
