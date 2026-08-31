import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { StampCard } from '../components/stamp/StampCard';
import { EmptyState } from '../components/common/EmptyState';
import { useDiaries } from '../hooks/useDiaries';
import { countries } from '../data/countries';
import { cities } from '../data/cities';
import { getVisitedCityIds } from '../utils/stats';
import type { CountryCode, SortOrder } from '../types';

export function StampsPage() {
  const { diaries, getSorted } = useDiaries();
  const [countryFilter, setCountryFilter] = useState<CountryCode | 'ALL'>('ALL');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [showLocked, setShowLocked] = useState(true);

  const visitedCityIds = useMemo(() => getVisitedCityIds(diaries), [diaries]);
  const sortedDiaries = getSorted(sortOrder, countryFilter === 'ALL' ? undefined : countryFilter);

  const lockedCities = useMemo(() => {
    if (!showLocked) return [];
    let unvisited = cities.filter((c) => !visitedCityIds.has(c.id));
    if (countryFilter !== 'ALL') {
      unvisited = unvisited.filter((c) => c.countryCode === countryFilter);
    }
    return unvisited.slice(0, 8);
  }, [visitedCityIds, countryFilter, showLocked]);

  const visitedCount = visitedCityIds.size;
  const totalCities = cities.length;

  return (
    <div className="page container">
      <p className="eyebrow">Show off your trips</p>
      <h1 className="page-title">
        Collect Travel <span className="serif">Stamps</span>
      </h1>

      <div className="stamps-header">
        <div className="stamps-progress" aria-label={`${visitedCount} / ${totalCities} 도시 방문`}>
          <span className="stamps-progress-text">{visitedCount}/{totalCities}</span>
        </div>
      </div>

      <div className="filter-bar">
        <div className="country-tabs" role="tablist" aria-label="국가 필터">
          <button
            type="button"
            className={`chip${countryFilter === 'ALL' ? ' chip-active' : ''}`}
            onClick={() => setCountryFilter('ALL')}
          >
            전체
          </button>
          {countries.map((c) => (
            <button
              key={c.code}
              type="button"
              className={`chip${countryFilter === c.code ? ' chip-active' : ''}`}
              onClick={() => setCountryFilter(c.code)}
            >
              {c.emoji}
            </button>
          ))}
        </div>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as SortOrder)}
          aria-label="정렬"
          className="sort-select"
        >
          <option value="newest">최신순</option>
          <option value="oldest">오래된순</option>
        </select>
        <label className="toggle-locked">
          <input
            type="checkbox"
            checked={showLocked}
            onChange={(e) => setShowLocked(e.target.checked)}
          />
          미방문 표시
        </label>
      </div>

      {sortedDiaries.length === 0 && lockedCities.length === 0 ? (
        <EmptyState
          title="아직 스탬프가 없어요"
          description="여행 기록을 만들어 첫 스탬프를 모아보세요!"
          action={
            <Link to="/diaries/new" className="btn btn-primary">
              <Plus size={18} /> 새 여행 기록
            </Link>
          }
        />
      ) : (
        <div className="grid-2 stamps-grid">
          {sortedDiaries.map((diary) => (
            <StampCard key={diary.id} diary={diary} />
          ))}
          {lockedCities.map((city) => (
            <StampCard key={`locked-${city.id}`} cityId={city.id} locked />
          ))}
        </div>
      )}
    </div>
  );
}
