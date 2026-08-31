import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/format';
import type { MapMarkerGroup } from '../../types';

type MapFallbackListProps = {
  groups: MapMarkerGroup[];
};

export function MapFallbackList({ groups }: MapFallbackListProps) {
  return (
    <div className="map-fallback">
      <p className="map-fallback-msg">지도를 불러오지 못했습니다. 방문 도시 목록을 표시합니다.</p>
      <ul className="map-fallback-list">
        {groups.map((group) => (
          <li key={group.cityId} className="map-fallback-item card">
            <img
              src={group.latestDiary.photo.thumbUrl}
              alt={group.latestDiary.photo.altDescription}
            />
            <div>
              <h3>{group.cityNameKo}</h3>
              <p>{formatDate(group.latestDiary.startDate)} · {group.count}개 기록</p>
              <Link to={`/diaries/${group.latestDiary.id}`} className="btn btn-primary btn-sm">
                기록 열기
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
