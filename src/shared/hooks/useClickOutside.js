import React from "react";

/**
 * Вызывает handler, когда пользователь нажал мимо элемента.
 * Нужен для меню, дропдаунов и поповеров.
 *
 * @param {React.RefObject<HTMLElement>} ref ссылка на элемент, «внутри» которого клик игнорируется
 * @param {() => void} handler что делать при клике снаружи
 */

export default function useClickOutside(ref, handler) {
  const handlerRef = React.useRef(handler);

  React.useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  React.useEffect(() => {
    function handleDocumentPointerDown(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        handlerRef.current();
      }
    }

    document.addEventListener("mousedown", handleDocumentPointerDown);

    return () => {
      document.removeEventListener("mousedown", handleDocumentPointerDown);
    };
  }, [ref]);
}
