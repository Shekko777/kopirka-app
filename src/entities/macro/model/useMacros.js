import React from "react";

import useLocalStorage from "shared/hooks/useLocalStorage";
import createId from "shared/lib/createId";
import demoMacros from "./demo-macros";

const STORAGE_KEY = "kopirka:macros";

/**
 * Вся работа с данными макросов: хранение, добавление, удаление.
 *
 * Зачем отдельный хук: компонент страницы должен отвечать на вопрос
 * «как это выглядит», а хук — «откуда берутся данные». Когда вместо
 * localStorage появится сервер, править нужно будет только этот файл,
 * а MacrosPage.jsx не изменится вообще.
 */
export default function useMacros() {
  const [macros, setMacros] = useLocalStorage(STORAGE_KEY, []);

  const addMacros = React.useCallback(
    ({ title, text }) => {
      // Считать id как macros.length + 1 нельзя: после удаления
      // из середины списка номера начнут повторяться, а React использует
      // key для сопоставления элементов между рендерами.
      setMacros((current) => [...current, { id: createId(), title, text }]);
    },
    [setMacros]
  );

  const deleteMacros = React.useCallback(
    (id) => {
      // Обновление через функцию: current — это всегда актуальный список.
      // Раньше здесь фильтровался macros из замыкания, а он мог быть
      // устаревшим, если удалить два макроса быстро подряд.
      setMacros((current) => current.filter((item) => item.id !== id));
    },
    [setMacros]
  );

  const fillWithDemo = React.useCallback(() => {
    setMacros(demoMacros);
  }, [setMacros]);

  return { macros, addMacros, deleteMacros, fillWithDemo };
}
