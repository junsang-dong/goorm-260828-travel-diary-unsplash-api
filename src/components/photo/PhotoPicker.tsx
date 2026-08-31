import { useState } from 'react';
import { Search, RefreshCw } from 'lucide-react';
import type { UnsplashPhoto } from '../../types';
import { useUnsplashPhotos } from '../../hooks/useUnsplashPhotos';
import { triggerDownload } from '../../services/unsplash';
import { EmptyState } from '../common/EmptyState';
import { PhotoGridSkeleton } from '../common/Skeleton';

type PhotoPickerProps = {
  searchQuery: string;
  selectedId?: string;
  onSelect: (photo: UnsplashPhoto) => void;
};

export function PhotoPicker({ searchQuery, selectedId, onSelect }: PhotoPickerProps) {
  const { photos, loading, error, errorType, search } = useUnsplashPhotos();
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    setHasSearched(true);
    await search(searchQuery);
  };

  const handleSelect = async (photo: UnsplashPhoto) => {
    onSelect(photo);
    await triggerDownload(photo.links.downloadLocation);
  };

  return (
    <div className="photo-picker">
      <div className="photo-picker-header">
        <p className="photo-picker-query">검색어: <strong>{searchQuery}</strong></p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleSearch}
          disabled={loading}
          aria-label="사진 검색"
        >
          <Search size={18} />
          {hasSearched ? '다시 검색' : '사진 검색'}
        </button>
      </div>

      {loading && <PhotoGridSkeleton />}

      {error && !loading && (
        <EmptyState
          title={error}
          description={
            errorType === 'missing_key'
              ? '.env 파일에 VITE_UNSPLASH_ACCESS_KEY를 설정해 주세요.'
              : errorType === 'rate_limit'
                ? 'Demo API는 시간당 50회로 제한됩니다. 잠시 후 다시 시도해 주세요.'
                : undefined
          }
          action={
            errorType !== 'missing_key' && errorType !== 'auth' ? (
              <button type="button" className="btn btn-secondary" onClick={handleSearch}>
                <RefreshCw size={16} /> 재시도
              </button>
            ) : undefined
          }
        />
      )}

      {!loading && !error && photos.length > 0 && (
        <div className="photo-grid" role="listbox" aria-label="사진 선택">
          {photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              role="option"
              aria-selected={selectedId === photo.id}
              className={`photo-item${selectedId === photo.id ? ' selected' : ''}`}
              onClick={() => handleSelect(photo)}
            >
              <img
                src={photo.urls.small}
                alt={photo.altDescription}
                loading="lazy"
              />
              <span className="photo-credit">
                Photo by{' '}
                <a
                  href={photo.photographer.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  {photo.photographer.name}
                </a>
                {' '}on{' '}
                <a
                  href={photo.links.html}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                >
                  Unsplash
                </a>
              </span>
            </button>
          ))}
        </div>
      )}

      {!loading && !error && hasSearched && photos.length === 0 && (
        <EmptyState
          title="검색 결과가 없습니다"
          description="다른 도시명이나 검색어를 사용해 보세요."
        />
      )}

      {!hasSearched && !loading && (
        <EmptyState
          title="사진을 검색해 보세요"
          description="검색 버튼을 눌러 이 도시의 여행 사진을 불러옵니다."
          action={
            <button type="button" className="btn btn-primary" onClick={handleSearch}>
              <Search size={18} /> 사진 검색
            </button>
          }
        />
      )}
    </div>
  );
}
