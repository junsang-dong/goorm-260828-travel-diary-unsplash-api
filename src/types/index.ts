export type CountryCode = 'KR' | 'PT' | 'JP' | 'CN' | 'NO' | 'IS';

export type DiaryPhoto = {
  id: string;
  imageUrl: string;
  thumbUrl: string;
  altDescription: string;
  photographerName: string;
  photographerUrl: string;
  unsplashUrl: string;
};

export type TravelDiary = {
  id: string;
  countryCode: CountryCode;
  cityId: string;
  title: string;
  startDate: string;
  endDate?: string;
  note: string;
  rating?: 1 | 2 | 3 | 4 | 5;
  companions?: string;
  tags: string[];
  photo: DiaryPhoto;
  createdAt: string;
  updatedAt: string;
};

export type City = {
  id: string;
  countryCode: CountryCode;
  nameKo: string;
  nameEn: string;
  latitude: number;
  longitude: number;
  searchQuery: string;
  emoji: string;
};

export type Country = {
  code: CountryCode;
  nameKo: string;
  nameEn: string;
  emoji: string;
};

export type UnsplashPhoto = {
  id: string;
  width: number;
  height: number;
  altDescription: string;
  urls: {
    regular: string;
    small: string;
    thumb: string;
  };
  photographer: {
    name: string;
    profileUrl: string;
  };
  links: {
    html: string;
    downloadLocation: string;
  };
};

export type StorageData = {
  version: number;
  diaries: TravelDiary[];
};

export type DiaryStats = {
  totalDiaries: number;
  visitedCountries: number;
  visitedCities: number;
  latestTravelDate: string | null;
};

export type SortOrder = 'newest' | 'oldest';

export type UnsplashErrorType =
  | 'missing_key'
  | 'auth'
  | 'rate_limit'
  | 'network'
  | 'not_found'
  | 'unknown';

export type MapMarkerGroup = {
  cityId: string;
  cityNameKo: string;
  cityNameEn: string;
  latitude: number;
  longitude: number;
  count: number;
  latestDiary: TravelDiary;
};
