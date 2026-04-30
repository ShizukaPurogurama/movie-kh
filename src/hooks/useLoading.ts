import { useState, useEffect } from 'react';

export const useLoading = (initialState = false, delay = 600) => {
  const [loading, setLoading] = useState(initialState);
  const [timer, setTimer] = useState<number | null>(null);

  // Start loading with minimum duration
  const startLoading = () => {
    if (timer) clearTimeout(timer);
    setLoading(true);
    const newTimer = window.setTimeout(() => {
      setLoading(false);
    }, delay);
    setTimer(newTimer);
  };

  // Force stop loading
  const stopLoading = () => {
    if (timer) clearTimeout(timer);
    setLoading(false);
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [timer]);

  return { loading, startLoading, stopLoading, setLoading };
};
