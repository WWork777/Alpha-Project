import Image from "next/image";
import Link from "next/link";
import Form from "../../../../components/Home/Form/Form";
import "../servicesinfo.scss";

export const metadata = {
  title: "Проектирование КМ",
  description: "Услуги Альфа-Проект",
  alternates: {
    canonical: "",
  },
  keywords: [],
  openGraph: {
    title: "Проектирование КМ",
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

export default function Arhcitect() {
  return (
    <>
      <div className="header-side header-side-km">
        <h1 className="cormorant-garamond-bold">Проектирование КМ</h1>
      </div>
      <div className="page-info">
        <div className="introduction">
          <div className="steps">
            <div className="steps-card">
              <div className="steps-num num-active">1</div>
              <div className="steps-text">
                <p>КМ — Конструкции металлические</p>
                <span>Первый этап разработки металлоконструкций</span>
              </div>
            </div>
            <div className="steps-card">
              <div className="steps-num">2</div>
              <div className="steps-text">
                <p>КМД — Деталировочные чертежи</p>
                <span>Завершающий этап разработки металлоконструкций</span>
              </div>
            </div>
            <div className="steps-card">
              <div className="steps-num">3</div>
              <div className="steps-text">
                <p>Изготовление металлоконструкций</p>
              </div>
            </div>
          </div>
          <Image
            src={`/Services/km/km.png`}
            alt="Проектирование домов и коттеджей, индивидуальное проектирование частных загородных домов"
            width={1000}
            height={1000}
          />
        </div>

        <div className="service-advantage">
          <div className="advantage-title">
            <h2>Надёжная основа вашего здания</h2>
            <p>
              Раздел КМ&nbsp;—&nbsp;основа здания и&nbsp;ключевая специализация
              нашей&nbsp;компании.<br></br>
              Мы&nbsp;гарантируем надежность, экономию средств
              и&nbsp;продуманность решений.
            </p>
          </div>
          <div className="advantage-container">
            <p>В рамках проектирования КМ мы:</p>
            <div className="advantage-card">
              <svg
                width="64px"
                height="64px"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    fill="#000000"
                    fillRule="evenodd"
                    d="M3 10a7 7 0 019.307-6.611 1 1 0 00.658-1.889 9 9 0 105.98 7.501 1 1 0 00-1.988.22A7 7 0 113 10zm14.75-5.338a1 1 0 00-1.5-1.324l-6.435 7.28-3.183-2.593a1 1 0 00-1.264 1.55l3.929 3.2a1 1 0 001.38-.113l7.072-8z"
                  ></path>{" "}
                </g>
              </svg>
              <div className="advantage-text">
                <p>
                  Определяем оптимальную расчетную схему металлического каркаса
                </p>
              </div>
            </div>
            <div className="advantage-card">
              <svg
                width="64px"
                height="64px"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    fill="#000000"
                    fillRule="evenodd"
                    d="M3 10a7 7 0 019.307-6.611 1 1 0 00.658-1.889 9 9 0 105.98 7.501 1 1 0 00-1.988.22A7 7 0 113 10zm14.75-5.338a1 1 0 00-1.5-1.324l-6.435 7.28-3.183-2.593a1 1 0 00-1.264 1.55l3.929 3.2a1 1 0 001.38-.113l7.072-8z"
                  ></path>{" "}
                </g>
              </svg>
              <div className="advantage-text">
                <p>Определяем оптимальный тип и сталь поперечных</p>
              </div>
            </div>
            <div className="advantage-card">
              <svg
                width="64px"
                height="64px"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    fill="#000000"
                    fillRule="evenodd"
                    d="M3 10a7 7 0 019.307-6.611 1 1 0 00.658-1.889 9 9 0 105.98 7.501 1 1 0 00-1.988.22A7 7 0 113 10zm14.75-5.338a1 1 0 00-1.5-1.324l-6.435 7.28-3.183-2.593a1 1 0 00-1.264 1.55l3.929 3.2a1 1 0 001.38-.113l7.072-8z"
                  ></path>{" "}
                </g>
              </svg>
              <div className="advantage-text">
                <p>Выполняем расчеты</p>
              </div>
            </div>
            <div className="advantage-card">
              <svg
                width="64px"
                height="64px"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    fill="#000000"
                    fillRule="evenodd"
                    d="M3 10a7 7 0 019.307-6.611 1 1 0 00.658-1.889 9 9 0 105.98 7.501 1 1 0 00-1.988.22A7 7 0 113 10zm14.75-5.338a1 1 0 00-1.5-1.324l-6.435 7.28-3.183-2.593a1 1 0 00-1.264 1.55l3.929 3.2a1 1 0 001.38-.113l7.072-8z"
                  ></path>{" "}
                </g>
              </svg>
              <div className="advantage-text">
                <p>Разрабатываем чертежи каркаса и его соединений</p>
              </div>
            </div>
            <div className="advantage-card">
              <svg
                width="64px"
                height="64px"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></g>
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    fill="#000000"
                    fillRule="evenodd"
                    d="M3 10a7 7 0 019.307-6.611 1 1 0 00.658-1.889 9 9 0 105.98 7.501 1 1 0 00-1.988.22A7 7 0 113 10zm14.75-5.338a1 1 0 00-1.5-1.324l-6.435 7.28-3.183-2.593a1 1 0 00-1.264 1.55l3.929 3.2a1 1 0 001.38-.113l7.072-8z"
                  ></path>{" "}
                </g>
              </svg>
              <div className="advantage-text">
                <p>Формируем спецификации</p>
              </div>
            </div>
            <div>
              <p>
                Выбор схемы каркаса в значительной степени влияет на
                металлоемкость, а значит и на стоимость здания. Именно поэтому
                важно доверить разработку каркаса профессионалам.
              </p>
              <p>
                Разработка проекта выполняется высокопрофессиональной
                специализированной командой в современных программных комплексах
                (включая трехмерное, BIM-моделирование).
              </p>
            </div>
          </div>
        </div>

        <div id="detailed" className="detailed">
          <div className="detailed-title">
            <h2>Этапы работы</h2>
            <p>Пошаговый процесс, где всё прозрачно и под контролем:</p>
          </div>
          <div className="detailed-content">
            <div className="detailed-accordion" id="accordionExample">
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="detailed-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseOne"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    1. Коммерческое предложение
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-x-lg"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                    </svg>
                  </button>
                </h2>
                <div
                  id="collapseOne"
                  className="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Анализируем задачу, уточняем исходные данные и
                    подготавливаем предложение с точной стоимостью и сроками.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="detailed-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse2"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    2. Техническое задание
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-x-lg"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                    </svg>
                  </button>
                </h2>
                <div
                  id="collapse2"
                  className="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Формируем техническое задание совместно с заказчиком:
                    учитываем архитектуру, нагрузки, требования к конструкции и
                    пожелания по экономике.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="detailed-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse3"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    3. Подписание договора
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-x-lg"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                    </svg>
                  </button>
                </h2>
                <div
                  id="collapse3"
                  className="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Фиксируем объём и состав работ, условия оплаты, этапность и
                    сроки. Работаем прозрачно и официально.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="detailed-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse4"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    4. Согласование схем
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-x-lg"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                    </svg>
                  </button>
                </h2>
                <div
                  id="collapse4"
                  className="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Разрабатываем предварительные схемы каркаса, оцениваем
                    металлоёмкость и удобство производства, согласовываем с вами
                    финальное решение.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="detailed-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse5"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    5. 3D моделирование
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-x-lg"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                    </svg>
                  </button>
                </h2>
                <div
                  id="collapse5"
                  className="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Создаём цифровую модель металлических конструкций в
                    современном ПО. Используем 3D и BIM для точности и
                    наглядности.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="detailed-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse6"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    6. Разработка чертежей
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-x-lg"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                    </svg>
                  </button>
                </h2>
                <div
                  id="collapse6"
                  className="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Готовим комплект чертежей раздела КМ: схемы, узлы,
                    спецификации и пояснительную записку — в соответствии с
                    действующими нормами.
                  </div>
                </div>
              </div>
              <div className="accordion-item">
                <h2 className="accordion-header">
                  <button
                    className="detailed-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse7"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    7. Сдача проекта
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-x-lg"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
                    </svg>
                  </button>
                </h2>
                <div
                  id="collapse7"
                  className="accordion-collapse collapse"
                  data-bs-parent="#accordionExample"
                >
                  <div className="accordion-body">
                    Передаём готовую документацию в согласованные сроки. При
                    необходимости — консультируем на стадии экспертизы или
                    реализации.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <Form /> */}
    </>
  );
}
