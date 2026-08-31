import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { getCityById } from '../../data/cities';
import { getCountryByCode } from '../../data/countries';
import { formatDate } from '../../utils/format';
import type { TravelDiary } from '../../types';

type StampCardProps = {
  diary?: TravelDiary;
  cityId?: string;
  locked?: boolean;
  onClick?: () => void;
};

export function StampCard({ diary, cityId, locked = false, onClick }: StampCardProps) {
  if (locked && cityId) {
    const city = getCityById(cityId);
    const country = city ? getCountryByCode(city.countryCode) : undefined;

    return (
      <div className="stamp-card stamp-card-locked" aria-label={`${city?.nameKo ?? ''} 미방문`}>
        <div className="stamp-perforation stamp-locked-inner">
          <div className="stamp-locked-content">
            <Lock size={28} aria-hidden="true" />
          </div>
        </div>
        <div className="stamp-card-info">
          <h3 className="stamp-card-city">{city?.nameKo ?? ''}</h3>
          <p className="stamp-card-meta">{country?.nameKo ?? ''} · Not yet visited</p>
        </div>
      </div>
    );
  }

  if (!diary) return null;

  const city = getCityById(diary.cityId);
  const country = getCountryByCode(diary.countryCode);

  const content = (
  <>
    <div className="stamp-perforation">
      <img
        src={diary.photo.thumbUrl}
        alt={diary.photo.altDescription}
        loading="lazy"
      />
    </div>
    <div className="stamp-card-info">
      <h3 className="stamp-card-city">{city?.nameKo ?? diary.cityId}</h3>
      <p className="stamp-card-meta">
        {country?.nameKo} · Visited {formatDate(diary.startDate)}
      </p>
    </div>
  </>
  );

  if (onClick) {
    return (
      <button type="button" className="stamp-card stamp-card-btn" onClick={onClick}>
        {content}
      </button>
    );
  }

  return (
    <Link to={`/diaries/${diary.id}`} className="stamp-card">
      {content}
    </Link>
  );
}
