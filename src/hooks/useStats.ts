import { useCallback, useMemo } from 'react';
import type { DiaryStats } from '../types';
import { useDiaries } from './useDiaries';
import { computeStats } from '../utils/stats';

export function useStats(): DiaryStats {
  const { diaries } = useDiaries();

  return useMemo(() => computeStats(diaries), [diaries]);
}

export function useStatsWithFormat() {
  const stats = useStats();
  const { diaries } = useDiaries();

  const latestLabel = useMemo(() => {
    if (!stats.latestTravelDate) return '아직 없음';
    return new Date(stats.latestTravelDate + 'T00:00:00').toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }, [stats.latestTravelDate]);

  return { stats, latestLabel, diaries };
}

export function useCityDiaryCount(cityId: string) {
  const { countByCity } = useDiaries();
  return useCallback(() => countByCity.get(cityId) ?? 0, [countByCity, cityId])();
}
