import { useCallback } from "react";
import { STORAGE_KEY } from "../config/keys";
import useLocalStorage from "shared/hooks/useLocalStorage";
import createId from "shared/lib/createId";
import demoMacros from "./demo-macros";

export default function useMacros() {
  const [macros, setMacros] = useLocalStorage(STORAGE_KEY, { left: [], right: [] });

  // ДОБАВИТЬ МАКРОС
  const addMacros = useCallback( 
    ({ title, text }) => {
      setMacros(current => [...current, { id: createId(), title, text }]);
    },
    [setMacros]
  );

  // УДАЛИТЬ МАКРОС
  const deleteMacros = useCallback( 
    (id) => {
      setMacros(current => current.filter((item) => item.id !== id));
    },
    [setMacros]
  );

  // ОБНОВИТЬ МАКРОС
  const updateMacros = useCallback(({id, title, text}) => {
    setMacros(current => current.map(macro => id === macro.id ? {...macro, title, text} : macro));
  }, [setMacros]);

  // ЗАПОЛНИТЬ ДЕМО МАКРОСЫ
  const fillWithDemo = useCallback(() => { 
    setMacros(demoMacros);
  }, [setMacros]);

  
  return { macros, addMacros, deleteMacros, updateMacros, fillWithDemo };
}
