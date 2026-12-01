/*
  Модальное окно. Ничего не знает о том, что внутри него.
  Передаётся:
    1. Opened - состояние открытия
    2. title - название модалки
    3. onClose - функция закрытия (для крестика и Esc)
    4. children - наполнение формы.
*/

import { useEffect} from "react";
import { createPortal } from "react-dom";
import "./Modal.css";

export default function Modal({ opened, title, onClose, children }) {
  useEffect(() => {
    if (!opened) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [opened, onClose]);

  if (!opened) return null; // Ничего не возвращаем, если форма не открыта.

  function handleOverlayMouseDown(event) {
    if (event.target === event.currentTarget) onClose();
  }

  return createPortal(
    <div className="modal" onMouseDown={handleOverlayMouseDown}>
      <div className="modal__container" role="dialog">
        <h2 className="modal__title">{title}</h2>
        <button
          className="modal__close"
          type="button"
          onClick={onClose}
        >
          ×
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
