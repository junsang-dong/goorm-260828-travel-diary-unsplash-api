import type { Country } from '../types';

export const countries: Country[] = [
  { code: 'KR', nameKo: '대한민국', nameEn: 'South Korea', emoji: '🇰🇷' },
  { code: 'PT', nameKo: '포르투갈', nameEn: 'Portugal', emoji: '🇵🇹' },
  { code: 'JP', nameKo: '일본', nameEn: 'Japan', emoji: '🇯🇵' },
  { code: 'CN', nameKo: '중국', nameEn: 'China', emoji: '🇨🇳' },
  { code: 'NO', nameKo: '노르웨이', nameEn: 'Norway', emoji: '🇳🇴' },
  { code: 'IS', nameKo: '아이슬란드', nameEn: 'Iceland', emoji: '🇮🇸' },
];

export function getCountryByCode(code: string) {
  return countries.find((country) => country.code === code);
}
