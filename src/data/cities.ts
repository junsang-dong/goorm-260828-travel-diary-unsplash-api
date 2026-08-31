import type { City, CountryCode } from '../types';

export const cities: City[] = [
  { id: 'seoul', countryCode: 'KR', nameKo: '서울', nameEn: 'Seoul', latitude: 37.5665, longitude: 126.978, searchQuery: 'Seoul Korea travel', emoji: '🏙️' },
  { id: 'busan', countryCode: 'KR', nameKo: '부산', nameEn: 'Busan', latitude: 35.1796, longitude: 129.0756, searchQuery: 'Busan Korea travel', emoji: '🌊' },
  { id: 'jeju', countryCode: 'KR', nameKo: '제주', nameEn: 'Jeju', latitude: 33.4996, longitude: 126.5312, searchQuery: 'Jeju Korea travel', emoji: '🌋' },
  { id: 'gyeongju', countryCode: 'KR', nameKo: '경주', nameEn: 'Gyeongju', latitude: 35.8562, longitude: 129.2247, searchQuery: 'Gyeongju Korea travel', emoji: '🏛️' },
  { id: 'jeonju', countryCode: 'KR', nameKo: '전주', nameEn: 'Jeonju', latitude: 35.8242, longitude: 127.148, searchQuery: 'Jeonju Korea travel', emoji: '🏘️' },
  { id: 'lisbon', countryCode: 'PT', nameKo: '리스본', nameEn: 'Lisbon', latitude: 38.7223, longitude: -9.1393, searchQuery: 'Lisbon Portugal travel', emoji: '🚋' },
  { id: 'porto', countryCode: 'PT', nameKo: '포르투', nameEn: 'Porto', latitude: 41.1579, longitude: -8.6291, searchQuery: 'Porto Portugal travel', emoji: '🍷' },
  { id: 'sintra', countryCode: 'PT', nameKo: '신트라', nameEn: 'Sintra', latitude: 38.8029, longitude: -9.3817, searchQuery: 'Sintra Portugal travel', emoji: '🏰' },
  { id: 'faro', countryCode: 'PT', nameKo: '파루', nameEn: 'Faro', latitude: 37.0194, longitude: -7.9322, searchQuery: 'Faro Portugal travel', emoji: '☀️' },
  { id: 'braga', countryCode: 'PT', nameKo: '브라가', nameEn: 'Braga', latitude: 41.5454, longitude: -8.4265, searchQuery: 'Braga Portugal travel', emoji: '⛪' },
  { id: 'tokyo', countryCode: 'JP', nameKo: '도쿄', nameEn: 'Tokyo', latitude: 35.6762, longitude: 139.6503, searchQuery: 'Tokyo Japan travel', emoji: '🗼' },
  { id: 'kyoto', countryCode: 'JP', nameKo: '교토', nameEn: 'Kyoto', latitude: 35.0116, longitude: 135.7681, searchQuery: 'Kyoto Japan travel', emoji: '⛩️' },
  { id: 'osaka', countryCode: 'JP', nameKo: '오사카', nameEn: 'Osaka', latitude: 34.6937, longitude: 135.5023, searchQuery: 'Osaka Japan travel', emoji: '🎡' },
  { id: 'sapporo', countryCode: 'JP', nameKo: '삿포로', nameEn: 'Sapporo', latitude: 43.0618, longitude: 141.3545, searchQuery: 'Sapporo Japan travel', emoji: '❄️' },
  { id: 'fukuoka', countryCode: 'JP', nameKo: '후쿠오카', nameEn: 'Fukuoka', latitude: 33.5904, longitude: 130.4017, searchQuery: 'Fukuoka Japan travel', emoji: '🍜' },
  { id: 'nara', countryCode: 'JP', nameKo: '나라', nameEn: 'Nara', latitude: 34.6851, longitude: 135.8048, searchQuery: 'Nara Japan travel', emoji: '🦌' },
  { id: 'beijing', countryCode: 'CN', nameKo: '베이징', nameEn: 'Beijing', latitude: 39.9042, longitude: 116.4074, searchQuery: 'Beijing China travel', emoji: '🏯' },
  { id: 'shanghai', countryCode: 'CN', nameKo: '상하이', nameEn: 'Shanghai', latitude: 31.2304, longitude: 121.4737, searchQuery: 'Shanghai China travel', emoji: '🌃' },
  { id: 'xian', countryCode: 'CN', nameKo: '시안', nameEn: "Xi'an", latitude: 34.3416, longitude: 108.9398, searchQuery: "Xi'an China travel", emoji: '🗿' },
  { id: 'chengdu', countryCode: 'CN', nameKo: '청두', nameEn: 'Chengdu', latitude: 30.5728, longitude: 104.0668, searchQuery: 'Chengdu China travel', emoji: '🐼' },
  { id: 'hangzhou', countryCode: 'CN', nameKo: '항저우', nameEn: 'Hangzhou', latitude: 30.2741, longitude: 120.1551, searchQuery: 'Hangzhou China travel', emoji: '🏞️' },
  { id: 'guangzhou', countryCode: 'CN', nameKo: '광저우', nameEn: 'Guangzhou', latitude: 23.1291, longitude: 113.2644, searchQuery: 'Guangzhou China travel', emoji: '🌺' },
  { id: 'oslo', countryCode: 'NO', nameKo: '오슬로', nameEn: 'Oslo', latitude: 59.9139, longitude: 10.7522, searchQuery: 'Oslo Norway travel', emoji: '🏔️' },
  { id: 'bergen', countryCode: 'NO', nameKo: '베르겐', nameEn: 'Bergen', latitude: 60.3913, longitude: 5.3221, searchQuery: 'Bergen Norway travel', emoji: '🌧️' },
  { id: 'tromso', countryCode: 'NO', nameKo: '트롬쇠', nameEn: 'Tromso', latitude: 69.6492, longitude: 18.9553, searchQuery: 'Tromso Norway travel', emoji: '🌌' },
  { id: 'stavanger', countryCode: 'NO', nameKo: '스타방에르', nameEn: 'Stavanger', latitude: 58.97, longitude: 5.7331, searchQuery: 'Stavanger Norway travel', emoji: '⛰️' },
  { id: 'alesund', countryCode: 'NO', nameKo: '올레순', nameEn: 'Alesund', latitude: 62.4722, longitude: 6.1495, searchQuery: 'Alesund Norway travel', emoji: '🏘️' },
  { id: 'reykjavik', countryCode: 'IS', nameKo: '레이캬비크', nameEn: 'Reykjavik', latitude: 64.1466, longitude: -21.9426, searchQuery: 'Reykjavik Iceland travel', emoji: '🌋' },
  { id: 'vik', countryCode: 'IS', nameKo: '비크', nameEn: 'Vik', latitude: 63.4186, longitude: -19.0059, searchQuery: 'Vik Iceland travel', emoji: '🏖️' },
  { id: 'akureyri', countryCode: 'IS', nameKo: '아쿠레이리', nameEn: 'Akureyri', latitude: 65.6835, longitude: -18.0878, searchQuery: 'Akureyri Iceland travel', emoji: '🐋' },
  { id: 'husavik', countryCode: 'IS', nameKo: '후사비크', nameEn: 'Husavik', latitude: 66.0449, longitude: -17.3389, searchQuery: 'Husavik Iceland travel', emoji: '🐳' },
  { id: 'selfoss', countryCode: 'IS', nameKo: '셀포스', nameEn: 'Selfoss', latitude: 63.9331, longitude: -20.9972, searchQuery: 'Selfoss Iceland travel', emoji: '💧' },
];

export function getCityById(id: string) {
  return cities.find((city) => city.id === id);
}

export function getCitiesByCountry(countryCode: CountryCode) {
  return cities.filter((city) => city.countryCode === countryCode);
}

export function buildSearchQuery(city: City, countryNameEn: string) {
  return `${city.nameEn} ${countryNameEn} travel landmark`;
}
