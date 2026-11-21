import "./InfoScreen.css";

/**
 * Экран-заглушка по центру области контента: заголовок, пояснение и действие.
 *
 * Живёт в shared, потому что у него уже три потребителя: пустой список
 * макросов, страница 404 и экран ошибки. Пока потребитель был один,
 * этот компонент был бы преждевременной абстракцией.
 *
 * @param {string} title крупный заголовок
 * @param {string} [text] пояснение под заголовком
 * @param {React.ReactNode} [children] кнопка или ссылка с действием
 */
export default function InfoScreen({ title, text, children }) {
  return (
    <div className="info-screen">
      <h2 className="info-screen__title">{title}</h2>
      {/* && вместо тернарника: если text не передали, ничего не рендерим */}
      {text && <p className="info-screen__text">{text}</p>}
      {children}
    </div>
  );
}
