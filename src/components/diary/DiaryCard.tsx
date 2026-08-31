import { Link } from 'react-router-dom';
import { getCityById } from '../../data/cities';
import { getCountryByCode } from '../../data/countries';
import { formatDateRange } from '../../utils/format';
import type { TravelDiary } from '../../types';

type DiaryCardProps = {
  diary: TravelDiary;
  variant?: 'default' | 'book';
};

export function DiaryCard({ diary, variant = 'default' }: DiaryCardProps) {
  const city = getCityById(diary.cityId);
  const country = getCountryByCode(diary.countryCode);

  if (variant === 'book') {
    return (
      <Link to={`/diaries/${diary.id}`} className="diary-book-card">
        <img
          src={diary.photo.imageUrl}
          alt={diary.photo.altDescription}
          loading="lazy"
        />
        <div className="diary-book-overlay">
          <h3 className="diary-book-title serif">{city?.nameKo}</h3>
          <p className="diary-book-subtitle">{diary.title}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/diaries/${diary.id}`} className="diary-card">
      <div className="diary-card-image">
        <img
          src={diary.photo.thumbUrl}
          alt={diary.photo.altDescription}
          loading="lazy"
        />
      </div>
      <div className="diary-card-body">
        <p className="diary-card-location">
          {country?.emoji} {city?.nameKo}, {country?.nameKo}
        </p>
        <h3 className="diary-card-title">{diary.title}</h3>
        <p className="diary-card-date">{formatDateRange(diary.startDate, diary.endDate)}</p>
      </div>
    </Link>
  );
}
