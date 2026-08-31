import { useCallback, useRef, useState } from 'react';
import type { UnsplashPhoto } from '../types';
import { searchPhotos, UnsplashError } from '../services/unsplash';

type CacheEntry = {
  photos: UnsplashPhoto[];
  timestamp: number;
};

const CACHE_TTL = 30 * 60 * 1000;

export function useUnsplashPhotos() {
  const cacheRef = useRef<Map<string, CacheEntry>>(new Map());
  const [photos, setPhotos] = useState<UnsplashPhoto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<string | null>(null);

  const search = useCallback(async (query: string) => {
    const cached = cacheRef.current.get(query);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      setPhotos(cached.photos);
      setError(null);
      setErrorType(null);
      return cached.photos;
    }

    setLoading(true);
    setError(null);
    setErrorType(null);

    try {
      const results = await searchPhotos(query);
      cacheRef.current.set(query, { photos: results, timestamp: Date.now() });
      setPhotos(results);
      return results;
    } catch (err) {
      if (err instanceof UnsplashError) {
        setError(err.message);
        setErrorType(err.type);
        if (err.type === 'rate_limit' && cached) {
          setPhotos(cached.photos);
        } else {
          setPhotos([]);
        }
      } else {
        setError('사진을 불러오지 못했습니다');
        setErrorType('unknown');
        setPhotos([]);
      }
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setPhotos([]);
    setError(null);
    setErrorType(null);
  }, []);

  return { photos, loading, error, errorType, search, clear };
}
