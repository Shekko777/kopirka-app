import { useRef, useCallback, useState} from "react";
import copyToClipboard from "shared/lib/copyToClipboard";
import useClickOutside from "shared/hooks/useClickOutside";
import { DotsIcon } from "shared/ui/icons";
import MacrosItemMenu from "./MacrosItemMenu";

export default function MacrosItem({ id, title, text, onDelete, onEdit }) {
  const [menuOpened, setMenuOpened] = useState(false);

  const menuRef = useRef(null);

  const closeMenu = useCallback(() => setMenuOpened(false), []);

  useClickOutside(menuRef, closeMenu);

  function handleCopy() {
    copyToClipboard(text);
  }

  return (
    <li className="macros__item">
      <button className="macros__text" type="button" title={text} onClick={handleCopy}>
        {title}
      </button>

      <div className="macros__menu-anchor" ref={menuRef}>
        <button
          className="macros__button"
          type="button"
          aria-label="Меню макроса"
          onClick={() => setMenuOpened((opened) => !opened)}
        >
          <DotsIcon />
        </button>

        {menuOpened && (
          <MacrosItemMenu
            onCopy={() => {
              handleCopy();
              closeMenu();
            }}
            onDelete={() => onDelete(id)}
            onUpdate={() => {
              onEdit({id, title, text});
              closeMenu();
            }}
          />
        )}
      </div>
    </li>
  );
}
