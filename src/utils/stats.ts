import type { DiaryStats, MapMarkerGroup, TravelDiary } from '../types';
import { getCityById } from '../data/cities';

export function computeStats(diaries: TravelDiary[]): DiaryStats {
  const countrySet = new Set(diaries.map((d) => d.countryCode));
  const citySet = new Set(diaries.map((d) => d.cityId));

  let latestTravelDate: string | null = null;
  for (const diary of diaries) {
    if (!latestTravelDate || diary.startDate > latestTravelDate) {
      latestTravelDate = diary.startDate;
    }
  }

  return {
    totalDiaries: diaries.length,
    visitedCountries: countrySet.size,
    visitedCities: citySet.size,
    latestTravelDate,
  };
}

export function groupDiariesByCity(diaries: TravelDiary[]): MapMarkerGroup[] {
  const groups = new Map<string, TravelDiary[]>();

  for (const diary of diaries) {
    const existing = groups.get(diary.cityId) ?? [];
    existing.push(diary);
    groups.set(diary.cityId, existing);
  }

  const result: MapMarkerGroup[] = [];

  for (const [cityId, cityDiaries] of groups) {
    const city = getCityById(cityId);
    if (!city) continue;

    const sorted = [...cityDiaries].sort(
      (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
    );

    result.push({
      cityId,
      cityNameKo: city.nameKo,
      cityNameEn: city.nameEn,
      latitude: city.latitude,
      longitude: city.longitude,
      count: cityDiaries.length,
      latestDiary: sorted[0],
    });
  }

  return result;
}

export function getVisitedCityIds(diaries: TravelDiary[]): Set<string> {
  return new Set(diaries.map((d) => d.cityId));
}
