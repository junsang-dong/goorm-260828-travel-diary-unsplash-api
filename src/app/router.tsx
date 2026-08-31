import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { HomePage } from '../pages/HomePage';
import { ExplorePage } from '../pages/ExplorePage';
import { DiaryCreatePage } from '../pages/DiaryCreatePage';
import { DiaryDetailPage } from '../pages/DiaryDetailPage';
import { DiaryEditPage } from '../pages/DiaryEditPage';
import { StampsPage } from '../pages/StampsPage';
import { MapPage } from '../pages/MapPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout><HomePage /></AppLayout>,
  },
  {
    path: '/explore',
    element: <AppLayout><ExplorePage /></AppLayout>,
  },
  {
    path: '/diaries/new',
    element: <AppLayout><DiaryCreatePage /></AppLayout>,
  },
  {
    path: '/diaries/:id',
    element: <AppLayout><DiaryDetailPage /></AppLayout>,
  },
  {
    path: '/diaries/:id/edit',
    element: <AppLayout><DiaryEditPage /></AppLayout>,
  },
  {
    path: '/stamps',
    element: <AppLayout><StampsPage /></AppLayout>,
  },
  {
    path: '/map',
    element: <AppLayout><MapPage /></AppLayout>,
  },
  {
    path: '*',
    element: <AppLayout><NotFoundPage /></AppLayout>,
  },
]);
