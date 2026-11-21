import React from "react";
import { createPortal } from "react-dom";
import "./Modal.css";

/**
 * Переиспользуемое модальное окно.
 * Содержимое передаётся через children, поэтому Modal ничего не знает
 * о том, что внутри — форма макроса, подтверждение удаления или текст.
 *
 * @param {boolean} opened открыта ли модалка
 * @param {string} title заголовок окна
 * @param {() => void} onClose вызывается при Escape, клике по фону и по крестику
 * @param {React.ReactNode} children содержимое окна
 */
export default function Modal({ opened, title, onClose, children }) {
  // Хуки вызываются всегда и в одном порядке, поэтому эффект стоит ДО
  // раннего return ниже. Условие «модалка закрыта» проверяем внутри эффекта.
  React.useEffect(() => {
    if (!opened) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [opened, onClose]);

  if (!opened) return null;

  function handleOverlayMouseDown(event) {
    // target — куда реально нажали, currentTarget — сам оверлей.
    // Они равны только если нажали по затемнённому фону, а не по окну внутри него.
    if (event.target === event.currentTarget) onClose();
  }

  // Портал рендерит разметку в конец <body>, а не в текущее место дерева.
  // Так модалка гарантированно перекрывает всё приложение и её не обрежет
  // ни overflow, ни z-index родителей. Пропсы и контекст при этом работают как обычно.
  return createPortal(
    <div className="modal" onMouseDown={handleOverlayMouseDown}>
      <div className="modal__container" role="dialog" aria-modal="true" aria-label={title}>
        <h2 className="modal__title">{title}</h2>
        <button
          className="modal__close"
          type="button"
          onClick={onClose}
          aria-label="Закрыть окно"
        >
          ×
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
