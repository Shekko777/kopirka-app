// Стиль вынесен из компонента: объект не создаётся заново на каждый рендер.
const cardsPageStyle = { paddingLeft: 40 };

export default function CardsPage() {
  return (
    <section className="cards-page" style={cardsPageStyle}>
      <h2>Страница карточек</h2>

      <ul className="cards">
        <li className="cards__item"></li>
      </ul>
    </section>
  );
}
