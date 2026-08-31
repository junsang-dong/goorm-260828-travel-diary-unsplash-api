import { useMemo } from 'react';
import type { CountryCode, SortOrder } from '../types';
import { useDiaryContext } from '../store/DiaryContext';

export function useDiaries() {
  const { diaries, addDiary, updateDiary, deleteDiary, getDiaryById, corrupted, loaded } =
    useDiaryContext();

  const getByCity = (cityId: string) => diaries.filter((d) => d.cityId === cityId);

  const getByCountry = (countryCode: CountryCode) =>
    diaries.filter((d) => d.countryCode === countryCode);

  const getRecent = (limit = 3) =>
    [...diaries]
      .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
      .slice(0, limit);

  const getSorted = (order: SortOrder = 'newest', countryCode?: CountryCode) => {
    let filtered = [...diaries];
    if (countryCode) {
      filtered = filtered.filter((d) => d.countryCode === countryCode);
    }
    return filtered.sort((a, b) => {
      const diff = new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
      return order === 'newest' ? diff : -diff;
    });
  };

  const countByCity = useMemo(() => {
    const map = new Map<string, number>();
    for (const d of diaries) {
      map.set(d.cityId, (map.get(d.cityId) ?? 0) + 1);
    }
    return map;
  }, [diaries]);

  return {
    diaries,
    corrupted,
    loaded,
    addDiary,
    updateDiary,
    deleteDiary,
    getDiaryById,
    getByCity,
    getByCountry,
    getRecent,
    getSorted,
    countByCity,
  };
}
