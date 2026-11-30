import { createBrowserRouter } from "react-router-dom"; // Использовать стандартно
// import { createHashRouter } from "react-router-dom"; // Использовать при сборке

import RootLayout from "widgets/root-layout/RootLayout"; // Каркас: сайдбар + контент
import MainPage from "pages/main/MainPage"; // ABOUT
import MacrosPage from "pages/macros/MacrosPage"; // Макросы
import CardsPage from "pages/cards/CardsPage"; // Карточки
import LinksPage from "pages/links/LinksPage"; // Ссылки
import NotFoundPage from "pages/not-found/NotFoundPage"; // 404
import ErrorPage from "pages/error/ErrorPage"; // Упавший роут

export const routes = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <MainPage /> },
      { path: "macros", element: <MacrosPage /> },
      { path: "cards", element: <CardsPage /> },
      { path: "links", element: <LinksPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

const router = createBrowserRouter(routes); // Дефолт для разработки
// const router = createHashRouter(routes); // При сборке в dist
export default router;
