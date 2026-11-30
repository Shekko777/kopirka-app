import { NavLink } from "react-router-dom";
import { useTheme } from "features/theme/ThemeProvider";
import { MoonIcon, SunIcon } from "shared/ui/icons";
import "./Sidebar.css";

const NAV_ITEMS = [
  { to: "/", label: "Главная", icon: "🏠", end: true },
  { to: "/macros", label: "Макросы", icon: "📍" },
  { to: "/cards", label: "Карточки", icon: "📚" },
  { to: "/links", label: "Ссылки", icon: "🔗" },
];

export default function Sidebar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="sidebar">
      {/* Шапка всего приложения */}
      <header className="header">
        <h1 className="header__title">
          <span className="header__title-span">К</span>опирка
        </h1>
      </header>

      {/* Список ссылок */}
      <nav className="nav">
        <ul className="nav__list">
          {NAV_ITEMS.map(({ to, label, icon, end = false }) => (
            <li className="nav__item" key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  isActive ? "nav__navlink nav__navlink_active" : "nav__navlink"
                }
              >
                <span aria-hidden="true">{icon}</span>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Смена темы приложения */}
      <button
        className="sidebar__theme-toggle"
        type="button"
        aria-label={theme === "light" ? "Включить тёмную тему" : "Включить светлую тему"}
        onClick={toggleTheme}
      >
        {theme === "light" ? <MoonIcon /> : <SunIcon />}
      </button>
    </aside>
  );
}
