import Image from "next/image";
import "./services.scss";
import "./servicesinfo.scss";
import Link from "next/link";
import Form from "../../../components/Home/Form/Form";
import Projects from "../../../components/Home/Projects/Projects";

export const metadata = {
  title: "Услуги Альфа-Проект",
  description: "Услуги Альфа-Проект",
  alternates: {
    canonical: "",
  },
  keywords: [],
  openGraph: {
    title: "Услуги Альфа-Проект",
    description: "Услуги Альфа-Проект",
    url: ``,
    images: [
      {
        url: `/favicon/favicon-96x96.png`,
        alt: "Альфа-Проект",
      },
    ],
  },
};

export default function Services() {
  return (
    <>
      <div className="services">
        <div className="header-side">
          <h1 className="cormorant-garamond-bold">Услуги</h1>
        </div>
        <div className="services-container">
          <div className="services-pc">
            <div className="services-card">
              <p>Проектирование КМ</p>
              <span>
                Надёжные металлоконструкции с расчётами и оптимизацией затрат
              </span>
              <Link href="/services/km">Подробнее</Link>
            </div>
            <div className="services-card">
              <p>Проектирование КЖ</p>
              <span>
                Железобетонные конструкции с продуманной логикой и высокой
                точностью
              </span>
              <Link href="/services/kj">Подробнее</Link>
            </div>
            <div className="services-card">
              <p>Чертежи КМД</p>
              <span>
                Чертежи для изготовления и монтажа без ошибок и доработок
              </span>
              <Link href="/services/kmd">Подробнее</Link>
            </div>
          </div>
        </div>
        <Projects />
      </div>
      {/* <Form/> */}
    </>
  );
}
