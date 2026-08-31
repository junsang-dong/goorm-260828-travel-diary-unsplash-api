import { Link } from 'react-router-dom';
import { Plus, BookOpen, Globe, MapPin } from 'lucide-react';
import { useDiaries } from '../hooks/useDiaries';
import { useStatsWithFormat } from '../hooks/useStats';
import { DiaryCard } from '../components/diary/DiaryCard';
import { EmptyState } from '../components/common/EmptyState';

export function HomePage() {
  const { diaries, getRecent, loaded } = useDiaries();
  const { stats, latestLabel } = useStatsWithFormat();
  const recent = getRecent(3);

  if (!loaded) {
    return <div className="page container"><p>로딩 중...</p></div>;
  }

  return (
    <div className="page container">
      <section className="hero">
        <p className="eyebrow">Travel Stamp Diary</p>
        <h1 className="hero-title">
          Relive your <span className="serif">Trips</span>
        </h1>
        <p className="hero-desc">
          세계 각 도시의 사진과 추억을 디지털 우표로 모아보세요.
        </p>
        <Link to="/diaries/new" className="btn btn-primary">
          <Plus size={18} /> 새 여행 기록
        </Link>
      </section>

      <section className="stats-section">
        <h2 className="section-title">나의 여행 통계</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <BookOpen size={20} className="stat-icon" />
            <span className="stat-value">{stats.totalDiaries}</span>
            <span className="stat-label">총 기록</span>
          </div>
          <div className="stat-card">
            <Globe size={20} className="stat-icon" />
            <span className="stat-value">{stats.visitedCountries}</span>
            <span className="stat-label">방문 국가</span>
          </div>
          <div className="stat-card">
            <MapPin size={20} className="stat-icon" />
            <span className="stat-value">{stats.visitedCities}</span>
            <span className="stat-label">방문 도시</span>
          </div>
        </div>
        <p className="stats-latest">최근 여행: {latestLabel}</p>
      </section>

      <section className="recent-section">
        <div className="section-header">
          <h2 className="section-title">최근 기록</h2>
          {diaries.length > 0 && (
            <Link to="/stamps" className="section-link">전체 보기</Link>
          )}
        </div>
        {recent.length === 0 ? (
          <EmptyState
            title="아직 여행 기록이 없어요"
            description="첫 여행 기록을 만들어 스탬프를 모아보세요!"
            action={
              <Link to="/diaries/new" className="btn btn-primary">
                <Plus size={18} /> 새 여행 기록
              </Link>
            }
          />
        ) : (
          <div className="diary-carousel">
            {recent.map((diary) => (
              <DiaryCard key={diary.id} diary={diary} variant="book" />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
