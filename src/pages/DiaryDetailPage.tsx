import { Link, useNavigate, useParams } from 'react-router-dom';
import { Pencil, Trash2, Star } from 'lucide-react';
import { useDiaries } from '../hooks/useDiaries';
import { useToast } from '../components/common/Toast';
import { getCityById } from '../data/cities';
import { getCountryByCode } from '../data/countries';
import { formatDateRange } from '../utils/format';
import { EmptyState } from '../components/common/EmptyState';

export function DiaryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getDiaryById, deleteDiary } = useDiaries();
  const { showToast } = useToast();

  const diary = id ? getDiaryById(id) : undefined;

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

  const city = getCityById(diary.cityId);
  const country = getCountryByCode(diary.countryCode);

  const handleDelete = () => {
    const confirmed = window.confirm('이 여행 기록을 삭제하시겠습니까?');
    if (!confirmed) return;
    deleteDiary(diary.id);
    showToast('여행 기록이 삭제되었습니다');
    navigate('/stamps');
  };

  return (
    <div className="page container">
      <div className="detail-hero">
        <img
          src={diary.photo.imageUrl}
          alt={diary.photo.altDescription}
          className="detail-image"
        />
      </div>

      <div className="detail-body card">
        <p className="detail-location">
          {country?.emoji} {city?.nameKo}, {country?.nameKo}
        </p>
        <h1 className="detail-title">{diary.title}</h1>
        <p className="detail-date">{formatDateRange(diary.startDate, diary.endDate)}</p>

        {diary.rating && (
          <div className="detail-rating" aria-label={`평점 ${diary.rating}점`}>
            {Array.from({ length: diary.rating }).map((_, i) => (
              <Star key={i} size={18} fill="var(--color-accent)" color="var(--color-accent)" />
            ))}
          </div>
        )}

        {diary.companions && (
          <p className="detail-companions">동행: {diary.companions}</p>
        )}

        {diary.note && <p className="detail-note">{diary.note}</p>}

        {diary.tags.length > 0 && (
          <div className="tag-list">
            {diary.tags.map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>
        )}

        <p className="photo-attribution">
          Photo by{' '}
          <a href={diary.photo.photographerUrl} target="_blank" rel="noopener noreferrer">
            {diary.photo.photographerName}
          </a>
          {' '}on{' '}
          <a href={diary.photo.unsplashUrl} target="_blank" rel="noopener noreferrer">
            Unsplash
          </a>
        </p>

        <div className="detail-actions">
          <Link to={`/diaries/${diary.id}/edit`} className="btn btn-secondary">
            <Pencil size={16} /> 수정
          </Link>
          <button type="button" className="btn btn-danger" onClick={handleDelete}>
            <Trash2 size={16} /> 삭제
          </button>
        </div>
      </div>
    </div>
  );
}
