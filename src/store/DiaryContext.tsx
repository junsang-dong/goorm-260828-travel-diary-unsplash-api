import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { DiaryPhoto, TravelDiary } from '../types';
import { loadDiaries, saveDiaries } from '../utils/storage';

type DiaryState = {
  diaries: TravelDiary[];
  corrupted: boolean;
  loaded: boolean;
};

type DiaryAction =
  | { type: 'LOAD'; payload: { diaries: TravelDiary[]; corrupted: boolean } }
  | { type: 'ADD'; payload: TravelDiary }
  | { type: 'UPDATE'; payload: { id: string; data: Partial<TravelDiary> } }
  | { type: 'DELETE'; payload: string }
  | { type: 'RESET' };

type DiaryContextValue = {
  diaries: TravelDiary[];
  corrupted: boolean;
  loaded: boolean;
  addDiary: (data: Omit<TravelDiary, 'id' | 'createdAt' | 'updatedAt'>) => TravelDiary;
  updateDiary: (id: string, data: Partial<TravelDiary>) => void;
  deleteDiary: (id: string) => void;
  getDiaryById: (id: string) => TravelDiary | undefined;
  resetStorage: () => void;
};

function diaryReducer(state: DiaryState, action: DiaryAction): DiaryState {
  switch (action.type) {
    case 'LOAD':
      return { diaries: action.payload.diaries, corrupted: action.payload.corrupted, loaded: true };
    case 'ADD':
      return { ...state, diaries: [action.payload, ...state.diaries] };
    case 'UPDATE': {
      const diaries = state.diaries.map((d) =>
        d.id === action.payload.id
          ? { ...d, ...action.payload.data, updatedAt: new Date().toISOString() }
          : d,
      );
      return { ...state, diaries };
    }
    case 'DELETE':
      return { ...state, diaries: state.diaries.filter((d) => d.id !== action.payload) };
    case 'RESET':
      return { diaries: [], corrupted: false, loaded: true };
    default:
      return state;
  }
}

const DiaryContext = createContext<DiaryContextValue | null>(null);

export function DiaryProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(diaryReducer, {
    diaries: [],
    corrupted: false,
    loaded: false,
  });

  useEffect(() => {
    const { diaries, corrupted } = loadDiaries();
    dispatch({ type: 'LOAD', payload: { diaries, corrupted } });
  }, []);

  useEffect(() => {
    if (state.loaded) {
      saveDiaries(state.diaries);
    }
  }, [state.diaries, state.loaded]);

  const addDiary = useCallback((data: Omit<TravelDiary, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newDiary: TravelDiary = { ...data, id: uuidv4(), createdAt: now, updatedAt: now };
    dispatch({ type: 'ADD', payload: newDiary });
    return newDiary;
  }, []);

  const updateDiary = useCallback((id: string, data: Partial<TravelDiary>) => {
    dispatch({ type: 'UPDATE', payload: { id, data } });
  }, []);

  const deleteDiary = useCallback((id: string) => {
    dispatch({ type: 'DELETE', payload: id });
  }, []);

  const getDiaryById = useCallback(
    (id: string) => state.diaries.find((d) => d.id === id),
    [state.diaries],
  );

  const resetStorage = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const value = useMemo(
    () => ({
      diaries: state.diaries,
      corrupted: state.corrupted,
      loaded: state.loaded,
      addDiary,
      updateDiary,
      deleteDiary,
      getDiaryById,
      resetStorage,
    }),
    [state, addDiary, updateDiary, deleteDiary, getDiaryById, resetStorage],
  );

  return <DiaryContext.Provider value={value}>{children}</DiaryContext.Provider>;
}

export function useDiaryContext() {
  const ctx = useContext(DiaryContext);
  if (!ctx) throw new Error('useDiaryContext must be used within DiaryProvider');
  return ctx;
}

export type { DiaryPhoto };
