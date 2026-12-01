/*
Заглушка для экранов, где может быть пустота: макросы, карточки, ссылки.
Почему отдельный: чтобы не дублировать стили и логику.
*/

import "./InfoScreen.css";

export default function InfoScreen({ title, text, children }) {
  return (
    <div className="info-screen">
      <h2 className="info-screen__title">{title}</h2>
      {text && <p className="info-screen__text">{text}</p>}
      {children}
    </div>
  );
}
