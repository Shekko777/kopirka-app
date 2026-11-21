import React from "react";

import copyToClipboard from "shared/lib/copyToClipboard";
import useClickOutside from "shared/hooks/useClickOutside";
import { DotsIcon } from "shared/ui/icons";
import MacrosItemMenu from "./MacrosItemMenu";

/*
  Один макрос в списке. Компонент назывался Macros — множественное число
  для одного элемента путает: непонятно, это список или его элемент.
*/
export default function MacrosItem({ id, title, text, onDelete }) {
  const [menuOpened, setMenuOpened] = React.useState(false);

  // ref охватывает и кнопку, и само меню. Если бы он оборачивал только меню,
  // клик по кнопке при открытом меню сработал бы дважды: сначала как
  // «клик снаружи» (меню закрылось), потом как нажатие кнопки (открылось).
  const menuRef = React.useRef(null);

  // useCallback, чтобы функция не создавалась заново на каждый рендер
  const closeMenu = React.useCallback(() => setMenuOpened(false), []);

  useClickOutside(menuRef, closeMenu);

  function handleCopy() {
    copyToClipboard(text);
  }

  return (
    <li className="macros__item">
      {/*
        Это <button>, а не <p>: клик по названию копирует текст, то есть
        элемент интерактивный. Кнопку можно поймать табом и нажать Enter,
        а абзац с onClick с клавиатуры недоступен вообще.
        title={text} показывает полный текст во всплывающей подсказке.
      */}
      <button className="macros__text" type="button" title={text} onClick={handleCopy}>
        {title}
      </button>

      <div className="macros__menu-anchor" ref={menuRef}>
        <button
          className="macros__button"
          type="button"
          aria-label="Меню макроса"
          aria-expanded={menuOpened}
          // Переключаем через функцию от предыдущего значения, а не
          // setMenuOpened(!menuOpened): так значение всегда актуальное
          onClick={() => setMenuOpened((opened) => !opened)}
        >
          <DotsIcon />
        </button>

        {/* Меню именно не рендерится, когда закрыто, — вместо CSS-класса
            с display: none. Так в DOM нет невидимых кнопок, которые
            может поймать таб или скринридер */}
        {menuOpened && (
          <MacrosItemMenu
            onCopy={() => {
              handleCopy();
              closeMenu();
            }}
            onDelete={() => onDelete(id)}
          />
        )}
      </div>
    </li>
  );
}
