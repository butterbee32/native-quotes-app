import { useCallback, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Quote, getRandomLocalQuote, getRandomQuoteFromApi, STORAGE_KEY_LAST_QUOTE } from '@/services/quotes';

export type UseRandomQuote = {
  quote: Quote | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

export function useRandomQuote(initiallyFetch = true): UseRandomQuote {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const loadingRef = useRef(false);

  const loadFromCache = useCallback(async (): Promise<Quote | null> => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY_LAST_QUOTE);
      if (!raw) return null;
      return JSON.parse(raw) as Quote;
    } catch {
      return null;
    }
  }, []);

  const saveToCache = useCallback(async (q: Quote) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY_LAST_QUOTE, JSON.stringify(q));
    } catch {
      // ignore cache errors
    }
  }, []);

  const refresh = useCallback(async () => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const fresh = await getRandomQuoteFromApi();
      setQuote(fresh);
      saveToCache(fresh);
    } catch (e: any) {
      // Try cache first
      const cached = await loadFromCache();
      if (cached) {
        setQuote(cached);
        setError('Showing last saved quote (offline).');
      } else {
        const local = getRandomLocalQuote();
        setQuote(local);
        setError('Showing a local quote (no internet).');
      }
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, [loadFromCache, saveToCache]);

  useEffect(() => {
    if (!initiallyFetch) return;
    // Start with cache quickly, then refresh in background
    (async () => {
      const cached = await loadFromCache();
      if (cached) setQuote(cached);
      await refresh();
    })();
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { quote, loading, error, refresh };
}
