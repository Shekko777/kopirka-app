// Стиль вынесен из компонента: объект не создаётся заново на каждый рендер.
const mainPageStyle = { paddingLeft: 40 };

export default function MainPage() {
  return (
    <section className="main-page" style={mainPageStyle}>
      <h2 className="main-page__title">Главная страница</h2>
      
    </section>
  );
}
