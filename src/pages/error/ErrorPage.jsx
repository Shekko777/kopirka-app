import { Link, useRouteError } from "react-router-dom";

import InfoScreen from "shared/ui/InfoScreen/InfoScreen";
import "./ErrorPage.css";

/*
  Рендерится вместо всего приложения, если роут упал с исключением
  (см. errorElement в app/routes.jsx). Сайдбара здесь нет, потому что
  сломаться мог и он сам — поэтому у страницы своя обёртка на всю высоту.
*/
export default function ErrorPage() {
  // useRouteError отдаёт то, что поймал react-router
  const error = useRouteError();

  return (
    <div className="error-page">
      <InfoScreen
        title="Что-то сломалось"
        // Текст ошибки удобен, пока проект в разработке.
        // Перед публикацией такое лучше писать только в консоль.
        text={error?.message ?? "Неизвестная ошибка"}
      >
        <Link className="info-screen__link" to="/">
          Вернуться на главную
        </Link>
      </InfoScreen>
    </div>
  );
}
