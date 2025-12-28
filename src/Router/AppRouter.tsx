import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { MainLayout } from '../Layout/MainLayout';
import { Home, Article, Category } from '../Pages';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'article/:id',
        element: <Article />,
      },
      {
        path: 'category',
        element: <Category />,
      },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
