import { useMemo } from 'react';
import { useRealtimeValue } from '@/hooks/useRealtimeValue';
import { toCollectionArray } from '@/lib/utils';

export const useRealtimeList = (path, options = {}) => {
  const { sortField = 'createdAt', direction = 'desc' } = options;
  const query = useRealtimeValue(path, {});

  const data = useMemo(() => {
    const list = toCollectionArray(query.data);

    return list.sort((first, second) => {
      const multiplier = direction === 'asc' ? 1 : -1;
      const firstValue = first?.[sortField] ?? first?.name ?? first?.title ?? 0;
      const secondValue = second?.[sortField] ?? second?.name ?? second?.title ?? 0;

      if (typeof firstValue === 'number' && typeof secondValue === 'number') {
        return (firstValue - secondValue) * multiplier;
      }

      return String(firstValue).localeCompare(String(secondValue)) * multiplier;
    });
  }, [direction, query.data, sortField]);

  return {
    ...query,
    data,
  };
};
