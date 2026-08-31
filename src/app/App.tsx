import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { DiaryProvider } from '../store/DiaryContext';
import { ToastProvider } from '../components/common/Toast';

export function App() {
  return (
    <DiaryProvider>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </DiaryProvider>
  );
}
