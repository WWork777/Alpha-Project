import "./hero.scss";

export default function Hero() {
  return (
    <>
      <div className="hero">
        <div className="background-layer" />
        <div className="mask-border-layer" />
        <div className="blurred-overlay" />
        <div className="hero-content">
          <div className="slogan">
            <div className="slogan-top">
              <p>Инженерная мысль, воплощенная в&nbsp;металле</p>
              <h1>Проектирование каркасов любой сложности</h1>
            </div>
            <a href="tel:+73822492357" className="hero-phone-link">
              Связаться с нами
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
