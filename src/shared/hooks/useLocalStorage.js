/*
  Хук для работы в localStorage.
  Принимает:
    key - ключ, в который записать.
    initialValue - начальное значение, которое будет установлено.
*/

import { useState, useEffect } from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored === null ? initialValue : JSON.parse(stored);
    } catch {
      return initialValue;
    }
  });

  // Каждый раз, когда меняется key или value - будет перезаписываться ключ в localStorage.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn("Ошибка при обновлении localStorage!")
    }
  }, [key, value]);

  return [value, setValue];
}
