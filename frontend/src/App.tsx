import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { V16Layout, V16Home, V16Projects, V16Detail } from './pages/public/v16/V16';
import NotFoundPage from './pages/public/NotFoundPage';

const AdminRoutes = lazy(() => import('./pages/admin/AdminRoutes'));
const router = createBrowserRouter([
  {
    element: <V16Layout />,
    children: [
      { path: '/', element: <V16Home /> },
      { path: '/projets', element: <V16Projects /> },
      { path: '/projets/:slug', element: <V16Detail /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  { path: '/admin/*', element: <AdminRoutes /> },
]);

export default function App() {
  return <Suspense fallback={null}><RouterProvider router={router} /></Suspense>;
}
