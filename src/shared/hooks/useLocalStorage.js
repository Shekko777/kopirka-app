import React from "react";

/**
 * useState, который переживает перезагрузку страницы.
 * Пользуются так же, как обычным useState:
 *   const [macros, setMacros] = useLocalStorage("kopirka:macros", []);
 *
 * @param {string} key ключ в localStorage
 * @param {*} initialValue значение, если в localStorage ещё ничего нет
 */
export default function useLocalStorage(key, initialValue) {
  // Функция внутри useState — «ленивый инициализатор»: React вызовет её
  // только на первом рендере, а не при каждом обновлении компонента.
  const [value, setValue] = React.useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch {
      // В localStorage лежит битый JSON или доступ запрещён настройками браузера
      return initialValue;
    }
  });

  React.useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Приватный режим или переполненное хранилище: работаем без сохранения
    }
  }, [key, value]);

  return [value, setValue];
}
