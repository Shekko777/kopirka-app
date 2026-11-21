import { Outlet } from "react-router-dom";

import Sidebar from "./sidebar/Sidebar";
import "./RootLayout.css";

/*
  Каркас приложения: слева постоянный сайдбар, справа — активная страница.
  <Outlet /> — это «дырка», куда react-router подставляет компонент того роута,
  который сейчас совпал с адресом. Сайдбар при переходах не перерисовывается
  и не теряет состояние, потому что живёт выше Outlet.

  Sidebar лежит внутри папки этого виджета, а не в shared: он используется ровно
  здесь и переиспользовать его негде.
*/
export default function RootLayout() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  );
}
