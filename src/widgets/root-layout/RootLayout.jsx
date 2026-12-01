// КАРКА ПРИЛОЖЕНИЯ
import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar/Sidebar";
import "./RootLayout.css";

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
