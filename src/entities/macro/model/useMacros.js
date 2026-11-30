import React from "react";

import useLocalStorage from "shared/hooks/useLocalStorage";
import createId from "shared/lib/createId";
import demoMacros from "./demo-macros";
import { STORAGE_KEY } from "../config/keys";

export default function useMacros() {
  const [macros, setMacros] = useLocalStorage(STORAGE_KEY, { left: [], right: [] });

  const addMacros = React.useCallback(
    ({ title, text }) => {
      setMacros(current => [...current, { id: createId(), title, text }]);
    },
    [setMacros]
  );

  const deleteMacros = React.useCallback(
    (id) => {
      setMacros(current => current.filter((item) => item.id !== id));
    },
    [setMacros]
  );

  const updateMacros = React.useCallback(({id, title, text}) => {
    setMacros(current => macros.map(macro => id === macro.id ? {...macro, title, text} : macro));
  }, [setMacros]);

  const fillWithDemo = React.useCallback(() => {
    setMacros(demoMacros);
  }, [setMacros]);

  return { macros, addMacros, deleteMacros, updateMacros, fillWithDemo };
}
