import { useEffect, useRef, useState } from 'react';
import { subscribePath } from '@/services/realtimeService';

export const useRealtimeValue = (path, initialValue = null, enabled = true) => {
  const initialValueRef = useRef(initialValue);
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState('');

  useEffect(() => {
    initialValueRef.current = initialValue;
  }, [initialValue, path]);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    setError('');

    const unsubscribe = subscribePath(
      path,
      (value) => {
        setData(value ?? initialValueRef.current);
        setLoading(false);
      },
      (nextError) => {
        console.error(nextError);
        setError('Something went wrong. Please try again later.');
        setLoading(false);
      },
    );

    return () => {
      unsubscribe?.();
    };
  }, [enabled, path]);

  return {
    data,
    loading,
    error,
  };
};
