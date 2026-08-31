import type { DiaryPhoto, UnsplashPhoto, UnsplashErrorType } from '../types';

const BASE_URL = 'https://api.unsplash.com';

export class UnsplashError extends Error {
  type: UnsplashErrorType;

  constructor(type: UnsplashErrorType, message: string) {
    super(message);
    this.type = type;
    this.name = 'UnsplashError';
  }
}

function getAccessKey(): string {
  return import.meta.env.VITE_UNSPLASH_ACCESS_KEY ?? '';
}

export function mapUnsplashPhoto(raw: {
  id: string;
  width: number;
  height: number;
  alt_description: string | null;
  urls: { regular: string; small: string; thumb: string };
  user: { name: string; links: { html: string } };
  links: { html: string; download_location: string };
}): UnsplashPhoto {
  return {
    id: raw.id,
    width: raw.width,
    height: raw.height,
    altDescription: raw.alt_description ?? 'Travel photo',
    urls: {
      regular: raw.urls.regular,
      small: raw.urls.small,
      thumb: raw.urls.thumb,
    },
    photographer: {
      name: raw.user.name,
      profileUrl: raw.user.links.html,
    },
    links: {
      html: raw.links.html,
      downloadLocation: raw.links.download_location,
    },
  };
}

export function toDiaryPhoto(photo: UnsplashPhoto): DiaryPhoto {
  return {
    id: photo.id,
    imageUrl: photo.urls.regular,
    thumbUrl: photo.urls.small,
    altDescription: photo.altDescription,
    photographerName: photo.photographer.name,
    photographerUrl: photo.photographer.profileUrl,
    unsplashUrl: photo.links.html,
  };
}

export async function searchPhotos(
  query: string,
  page = 1,
): Promise<UnsplashPhoto[]> {
  const accessKey = getAccessKey();
  if (!accessKey || accessKey === 'your_access_key') {
    throw new UnsplashError('missing_key', '사진 서비스를 설정해 주세요');
  }

  const params = new URLSearchParams({
    query,
    orientation: 'landscape',
    content_filter: 'high',
    page: String(page),
    per_page: '12',
  });

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}/search/photos?${params}`, {
      headers: {
        Authorization: `Client-ID ${accessKey}`,
        'Accept-Version': 'v1',
      },
    });
  } catch {
    throw new UnsplashError('network', '인터넷 연결을 확인해 주세요');
  }

  if (response.status === 401 || response.status === 403) {
    throw new UnsplashError('auth', '사진 서비스 인증을 확인해 주세요');
  }

  if (response.status === 429) {
    throw new UnsplashError('rate_limit', '잠시 후 다시 검색해 주세요');
  }

  if (!response.ok) {
    throw new UnsplashError('unknown', '사진을 불러오지 못했습니다');
  }

  const data = (await response.json()) as {
    results: Parameters<typeof mapUnsplashPhoto>[0][];
  };

  if (!data.results || data.results.length === 0) {
    throw new UnsplashError('not_found', '다른 도시명이나 검색어를 사용해 보세요');
  }

  return data.results.map(mapUnsplashPhoto);
}

export async function triggerDownload(downloadLocation: string): Promise<void> {
  const accessKey = getAccessKey();
  if (!accessKey || accessKey === 'your_access_key') return;

  try {
    await fetch(downloadLocation, {
      headers: {
        Authorization: `Client-ID ${accessKey}`,
      },
    });
  } catch {
    // download tracking is best-effort
  }
}
