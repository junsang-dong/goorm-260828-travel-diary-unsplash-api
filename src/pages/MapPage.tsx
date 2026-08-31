import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useDiaries } from '../hooks/useDiaries';
import { groupDiariesByCity } from '../utils/stats';
import { formatDate } from '../utils/format';
import { EmptyState } from '../components/common/EmptyState';
import { MapFallbackList } from '../components/map/MapFallbackList';
import { Plus } from 'lucide-react';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export function MapPage() {
  const { diaries } = useDiaries();
  const [mounted, setMounted] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const markerGroups = groupDiariesByCity(diaries);

  if (diaries.length === 0) {
    return (
      <div className="page container">
        <p className="eyebrow">Map your memories</p>
        <h1 className="page-title">추억 지도</h1>
        <EmptyState
          title="지도에 표시할 기록이 없어요"
          description="여행 기록을 만들면 방문 도시가 지도에 나타납니다."
          action={
            <Link to="/diaries/new" className="btn btn-primary">
              <Plus size={18} /> 새 여행 기록
            </Link>
          }
        />
      </div>
    );
  }

  if (!mounted) {
    return (
      <div className="page container">
        <p className="eyebrow">Map your memories</p>
        <h1 className="page-title">추억 지도</h1>
        <p>지도 로딩 중...</p>
      </div>
    );
  }

  if (mapFailed) {
    return (
      <div className="page container">
        <p className="eyebrow">Map your memories</p>
        <h1 className="page-title">추억 지도</h1>
        <MapFallbackList groups={markerGroups} />
      </div>
    );
  }

  const center: [number, number] = markerGroups.length > 0
    ? [markerGroups[0].latitude, markerGroups[0].longitude]
    : [20, 0];

  return (
    <div className="page map-page">
      <div className="container map-header">
        <p className="eyebrow">Map your memories</p>
        <h1 className="page-title">추억 지도</h1>
      </div>
      <div className="map-wrapper">
        <MapContainer
          center={center}
          zoom={3}
          className="leaflet-map"
          scrollWheelZoom
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            eventHandlers={{
              tileerror: () => setMapFailed(true),
            }}
          />
          {markerGroups.map((group) => (
            <Marker key={group.cityId} position={[group.latitude, group.longitude]}>
              <Popup>
                <div className="map-popup">
                  <img
                    src={group.latestDiary.photo.thumbUrl}
                    alt={group.latestDiary.photo.altDescription}
                  />
                  <h3>{group.cityNameKo}</h3>
                  <p>{formatDate(group.latestDiary.startDate)}</p>
                  {group.count > 1 && <p className="map-popup-count">{group.count}개 기록</p>}
                  <Link to={`/diaries/${group.latestDiary.id}`} className="btn btn-primary btn-sm">
                    기록 열기
                  </Link>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
