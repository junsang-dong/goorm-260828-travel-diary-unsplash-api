import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="page container">
      <div className="not-found">
        <h1 className="not-found-code">404</h1>
        <h2 className="not-found-title">페이지를 찾을 수 없습니다</h2>
        <p className="not-found-desc">요청하신 페이지가 존재하지 않거나 이동되었습니다.</p>
        <Link to="/" className="btn btn-primary">
          <Home size={18} /> 홈으로 이동
        </Link>
      </div>
    </div>
  );
}
