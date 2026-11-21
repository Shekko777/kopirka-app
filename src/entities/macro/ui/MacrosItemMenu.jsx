/*
  Выпадающее меню одного макроса.

  Компонент стал «глупым»: он не знает ни про localStorage, ни про то, какой
  именно макрос удаляют, — только вызывает переданные колбэки. Всё, что он
  умеет, видно по его пропсам, и это делает его предсказуемым.

  Логика «закрыть по клику снаружи» переехала в shared/hooks/useClickOutside,
  потому что она нужна не только здесь. Раньше она была написана здесь через
  React.useState вместо React.useEffect — из-за этого слушатель события
  вообще никогда не навешивался.
*/
export default function MacrosItemMenu({ onCopy, onDelete }) {
  return (
    <ul className="macros-menu">
      <li>
        <button className="macros-menu__button" type="button" onClick={onCopy}>
          Копировать текст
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
