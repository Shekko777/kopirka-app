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
  const [value, setValue] = React.useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch {
      return initialValue;
    }
  });

  React.useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn("Ошибка при обновлении localStorage!")
    }
  }, [key, value]);

  return [value, setValue];
}
