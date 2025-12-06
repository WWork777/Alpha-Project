import Image from "next/image";
import "./hero.scss";
import Link from "next/link";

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
            <button
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#exampleModal"
            >
              <Link href="tel:+7 (3842) 49-23-57">Связаться с нами</Link>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
