import { useState, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { DiaryForm, type DiarySubmitValues } from '../components/diary/DiaryForm';
import { PhotoPicker } from '../components/photo/PhotoPicker';
import { useDiaries } from '../hooks/useDiaries';
import { useToast } from '../components/common/Toast';
import { toDiaryPhoto } from '../services/unsplash';
import { getCityById, buildSearchQuery } from '../data/cities';
import { getCountryByCode } from '../data/countries';
import type { DiaryPhoto, UnsplashPhoto } from '../types';
import { EmptyState } from '../components/common/EmptyState';

export function DiaryEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getDiaryById, updateDiary } = useDiaries();
  const { showToast } = useToast();

  const diary = id ? getDiaryById(id) : undefined;
  const [photo, setPhoto] = useState<DiaryPhoto | null>(diary?.photo ?? null);
  const [showPhotoPicker, setShowPhotoPicker] = useState(false);

  const searchQuery = useMemo(() => {
    if (!diary) return '';
    const city = getCityById(diary.cityId);
    const country = getCountryByCode(diary.countryCode);
    if (!city || !country) return '';
    return buildSearchQuery(city, country.nameEn);
  }, [diary]);

  if (!diary) {
    return (
      <div className="page container">
        <EmptyState
          title="기록을 찾을 수 없습니다"
          action={<Link to="/" className="btn btn-primary">홈으로</Link>}
        />
      </div>
    );
  }

  const handlePhotoSelect = (unsplashPhoto: UnsplashPhoto) => {
    setPhoto(toDiaryPhoto(unsplashPhoto));
    setShowPhotoPicker(false);
  };

  const handleSubmit = (values: DiarySubmitValues) => {
    updateDiary(diary.id, {
      countryCode: values.countryCode,
      cityId: values.cityId,
      title: values.title,
      startDate: values.startDate,
      endDate: values.endDate,
      note: values.note ?? '',
      rating: values.rating,
      companions: values.companions,
      tags: values.tags,
      photo: values.photo,
    });
    showToast('여행 기록이 수정되었습니다');
    navigate(`/diaries/${diary.id}`);
  };

  return (
    <div className="page container">
      <p className="eyebrow">Edit Diary</p>
      <h1 className="page-title">기록 수정</h1>

      <div className="edit-photo-section">
        {photo && (
          <img
            src={photo.thumbUrl}
            alt={photo.altDescription}
            className="edit-photo-thumb"
          />
        )}
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setShowPhotoPicker(!showPhotoPicker)}
        >
          사진 변경
        </button>
      </div>

      {showPhotoPicker && searchQuery && (
        <PhotoPicker
          searchQuery={searchQuery}
          selectedId={photo?.id}
          onSelect={handlePhotoSelect}
        />
      )}

      <DiaryForm
        defaultValues={{
          countryCode: diary.countryCode,
          cityId: diary.cityId,
          title: diary.title,
          startDate: diary.startDate,
          endDate: diary.endDate ?? '',
          note: diary.note,
          rating: diary.rating ?? '',
          companions: diary.companions ?? '',
          tags: diary.tags.join(', '),
        }}
        photo={photo ?? undefined}
        onSubmit={handleSubmit}
        submitLabel="수정 저장"
      />
    </div>
  );
}
