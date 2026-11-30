export default function MacrosItemMenu({ onCopy, onDelete, onUpdate }) {
  return (
    <ul className="macros-menu">
      <li>
        <button className="macros-menu__button" type="button" onClick={onCopy}>
          Копировать текст
        </button>
      </li>
      <li>
        <button className="macros-menu__button" type="button" onClick={onUpdate}>
          Редактировать
        </button>
      </li>
      <li>
        <button
          className="macros-menu__button macros-menu__button_danger"
          type="button"
          onClick={onDelete}
        >
          Удалить
        </button>
      </li>
    </ul>
  );
}
