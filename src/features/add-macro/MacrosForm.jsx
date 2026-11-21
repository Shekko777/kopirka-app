import React from "react";

/**
 * Форма создания макроса. Живёт внутри Modal, но ничего о нём не знает:
 * просто отдаёт готовые данные наверх через onSubmit.
 *
 * @param {({ title, text }) => void} onSubmit
 */

export default function MacrosForm({ onSubmit }) {
  const [title, setTitle] = React.useState("");
  const [text, setText] = React.useState("");

  const isValid = title.trim() !== "" && text.trim() !== "";

  function handleSubmit(event) {
    event.preventDefault();
    if (!isValid) return;

    onSubmit({ title: title.trim(), text: text.trim() });
    setTitle("");
    setText("");
  }

  return (
    <form className="macros-form" onSubmit={handleSubmit}>
      <label className="macros-form__label">
        Название
        <input
          className="macros-form__input"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Например: Приветствие"
          autoFocus
        />
      </label>

      <label className="macros-form__label">
        Текст для копирования
        <textarea
          className="macros-form__input macros-form__input_textarea"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={4}
          placeholder="Текст, который попадёт в буфер обмена"
        />
      </label>

      {/* Кнопка заблокирована, пока форма не заполнена */}
      <button className="macros-form__submit" type="submit" disabled={!isValid}>
        Добавить
      </button>
    </form>
  );
}
