import { Link } from "react-router-dom";

import InfoScreen from "shared/ui/InfoScreen/InfoScreen";

export default function NotFoundPage() {
  return (
    <InfoScreen title="404" text="Такой страницы в «Копирке» нет.">
      <Link className="info-screen__link" to="/">
        Вернуться на главную
      </Link>
    </InfoScreen>
  );
}
