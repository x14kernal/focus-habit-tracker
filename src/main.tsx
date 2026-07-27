import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import { createBrowserRouter, RouterProvider } from 'react-router';
import Layout from './components/Layout.tsx';
import Homepage from './pages/Homepage.tsx';
import Settings from './pages/Settings.tsx';
import NotFound from './pages/NotFound.tsx';

const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      {
        index: true,
        Component: Homepage,
      },
      {
        path: 'settings',
        Component: Settings,
      },
      {
        path: '*',
        Component: NotFound,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
