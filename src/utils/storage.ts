import type { TravelDiary } from '../types';

const STORAGE_KEY = 'travel-stamp-diary:v1';
const CURRENT_VERSION = 1;

export function loadDiaries(): { diaries: TravelDiary[]; corrupted: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { diaries: [], corrupted: false };
    }

    const parsed = JSON.parse(raw) as { version?: number; diaries?: TravelDiary[] };

    if (!parsed || typeof parsed !== 'object') {
      return { diaries: [], corrupted: true };
    }

    const version = parsed.version ?? 0;
    const diaries = Array.isArray(parsed.diaries) ? parsed.diaries : [];

    if (version < CURRENT_VERSION) {
      return { diaries: migrateData(version, diaries), corrupted: false };
    }

    return { diaries, corrupted: false };
  } catch {
    return { diaries: [], corrupted: true };
  }
}

function migrateData(_fromVersion: number, diaries: TravelDiary[]): TravelDiary[] {
  return diaries;
}

export function saveDiaries(diaries: TravelDiary[]): void {
  const data = { version: CURRENT_VERSION, diaries };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function clearStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}
