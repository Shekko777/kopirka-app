/*
  Для отслеживания кликов за пределами элемента.
  Принимает ref - элемент, и handle - действие, что сделать когда кликнули.
*/

import { useRef, useEffect } from "react";

export default function useClickOutside(ref, handler) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    function handleDocumentPointerDown(event) {
      if (ref.current && !ref.current.contains(event.target)) handlerRef.current();
    }

    document.addEventListener("mousedown", handleDocumentPointerDown);

    return () => {
      document.removeEventListener("mousedown", handleDocumentPointerDown);
    };
  }, [ref]);
}
