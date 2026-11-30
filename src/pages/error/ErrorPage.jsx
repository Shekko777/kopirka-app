import { Link, useRouteError } from "react-router-dom";

import InfoScreen from "shared/ui/InfoScreen/InfoScreen";
import "./ErrorPage.css";

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <div className="error-page">
      <InfoScreen
        title="Что-то сломалось"
        text={error?.message ?? "Неизвестная ошибка"}
      >
        <Link className="info-screen__link" to="/">
          Вернуться на главную
        </Link>
      </InfoScreen>
    </div>
  );
}
