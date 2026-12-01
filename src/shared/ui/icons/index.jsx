// ИКОНКА ПЛЮСА ДЛЯ КНОПОК ДОБАВЛЕНИЯ
export function PlusIcon({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" fill="none" aria-hidden="true">
      <line x1="25" y1="13" x2="25" y2="37" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <line x1="13" y1="25" x2="37" y2="25" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

// ТОЧКИ ДЛЯ КНОПОК -> ...
export function DotsIcon() {
  return (
    <svg width="20" height="15" viewBox="0 0 50 50" fill="none" aria-hidden="true">
      <circle cx="8" cy="25" r="6" fill="currentColor" />
      <circle cx="27" cy="25" r="6" fill="currentColor" />
      <circle cx="48" cy="25" r="6" fill="currentColor" />
    </svg>
  );
}

// ЛУНА ДЛЯ ТЕМЫ
export function MoonIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 12.79A9 9 0 0 1 11.21 3 7 7 0 1 0 21 12.79z" fill="#302762" />
    </svg>
  );
}

// СОЛНЦЕ ДЛЯ ТЕМЫ
export function SunIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="5" fill="#FFEB3B" />
      <g stroke="#FFEB3B" strokeWidth="2">
        <line x1="12" y1="1" x2="12" y2="4" />
        <line x1="12" y1="20" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="4" y2="12" />
        <line x1="20" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </g>
    </svg>
  );
}
