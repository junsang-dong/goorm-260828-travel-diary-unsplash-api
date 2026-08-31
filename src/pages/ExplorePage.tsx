import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { countries } from '../data/countries';
import { cities } from '../data/cities';
import { useDiaries } from '../hooks/useDiaries';
import type { CountryCode } from '../types';

export function ExplorePage() {
  const [activeCountry, setActiveCountry] = useState<CountryCode | 'ALL'>('ALL');
  const [search, setSearch] = useState('');
  const { countByCity } = useDiaries();

  const filtered = useMemo(() => {
    let result = cities;
    if (activeCountry !== 'ALL') {
      result = result.filter((c) => c.countryCode === activeCountry);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (c) =>
          c.nameKo.toLowerCase().includes(q) ||
          c.nameEn.toLowerCase().includes(q),
      );
    }
    return result;
  }, [activeCountry, search]);

  return (
    <div className="page container">
      <p className="eyebrow">Explore</p>
      <h1 className="page-title">도시 탐색</h1>
      <p className="page-subtitle">여행하고 싶은 도시를 찾아보세요</p>

      <div className="search-bar">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          placeholder="도시명 검색 (한글/영문)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="도시 검색"
        />
      </div>

      <div className="country-tabs" role="tablist" aria-label="국가 필터">
        <button
          type="button"
          role="tab"
          aria-selected={activeCountry === 'ALL'}
          className={`chip${activeCountry === 'ALL' ? ' chip-active' : ''}`}
          onClick={() => setActiveCountry('ALL')}
        >
          전체
        </button>
        {countries.map((c) => (
          <button
            key={c.code}
            type="button"
            role="tab"
            aria-selected={activeCountry === c.code}
            className={`chip${activeCountry === c.code ? ' chip-active' : ''}`}
            onClick={() => setActiveCountry(c.code)}
          >
            {c.emoji} {c.nameKo}
          </button>
        ))}
      </div>

      <div className="city-grid">
        {filtered.map((city) => {
          const count = countByCity.get(city.id) ?? 0;
          const country = countries.find((c) => c.code === city.countryCode);
          return (
            <Link
              key={city.id}
              to={`/diaries/new?city=${city.id}`}
              className="city-card"
            >
              <span className="city-emoji">{city.emoji}</span>
              <h3 className="city-name">{city.nameKo}</h3>
              <p className="city-meta">{country?.nameKo} · {city.nameEn}</p>
              <p className="city-count">{count > 0 ? `기록 ${count}개` : '기록 없음'}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
