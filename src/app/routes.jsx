import { createBrowserRouter } from "react-router-dom";

import RootLayout from "widgets/root-layout/RootLayout"; // Каркас: сайдбар + контент
import MainPage from "pages/main/MainPage"; // Страница о продукте
import MacrosPage from "pages/macros/MacrosPage"; // Страница макросов
import CardsPage from "pages/cards/CardsPage"; // Страница с карточками
import LinksPage from "pages/links/LinksPage"; // Страница с пользовательскими ссылками
import NotFoundPage from "pages/not-found/NotFoundPage"; // Неизвестный адрес
import ErrorPage from "pages/error/ErrorPage"; // Упавший роут

/*
  Этот файл — карта адресов приложения, и только она.
  Разметка каркаса уехала в widgets/root-layout, поэтому здесь с одного взгляда
  видно, какие в приложении есть URL.

  Список роутов экспортируется отдельно от самого роутера, чтобы карту
  адресов можно было читать и менять в одном месте, не трогая сборку роутера.
*/
export const routes = [
  {
    path: "/",
    element: <RootLayout />,
    // Ловит исключения из RootLayout и любого дочернего роута.
    // Без errorElement упавший компонент показывает системный экран react-router.
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <MainPage /> },
      { path: "macros", element: <MacrosPage /> },
      { path: "cards", element: <CardsPage /> },
      { path: "links", element: <LinksPage /> },
      // Заглушка для всех неизвестных адресов. Стоит дочерним роутом,
      // поэтому сайдбар остаётся на месте и пользователь может уйти по меню.
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

const router = createBrowserRouter(routes);

export default router;
