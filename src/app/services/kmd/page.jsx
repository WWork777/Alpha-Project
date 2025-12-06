import Image from "next/image";
import Link from "next/link";
import Form from "../../../../components/Home/Form/Form";
import "../servicesinfo.scss";

export const metadata = {
  title: "Разработка КМД",
  description: "Услуги Альфа-Проект",
  alternates: {
    canonical: "",
  },
  keywords: [],
  openGraph: {
    title: "Разработка КМД",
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
      <div className="header-side header-side-kmd">
        <h1 className="cormorant-garamond-bold">Разработка КМД</h1>
      </div>
      <div className="page-info">
        <div className="introduction">
          <div className="steps">
            <div className="steps-card">
              <div className="steps-num">1</div>
              <div className="steps-text">
                <p>КМ — Конструкции металлические</p>
                <span>Первый этап разработки металлоконструкций</span>
              </div>
            </div>
            <div className="steps-card">
              <div className="steps-num num-active">2</div>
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
            <h2>Чертежи для производства и монтажа</h2>
            <p>
              Раздел КМД — это финальный комплект документации, по которому
              изготавливаются и монтируются строительные металлоконструкции. На
              его основе работают производственные и монтажные бригады: он
              включает всю необходимую информацию для сборки, сварки, контроля и
              установки изделий.
            </p>
          </div>
          <div className="advantage-container">
            <p>
              Работа над КМД начинается только после завершения раздела КМ. Мы
              формируем точную 3D-модель конструкции и получаем из неё рабочие
              чертежи.
            </p>
            <p>В рамках разработки КМД мы:</p>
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
                  Создаём детализированную 3D-модель всех конструктивных
                  элементов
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
                <p>Подготавливаем полный комплект чертежей для производства</p>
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
                <p>Формируем спецификации и маркировку</p>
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
                <p>Обеспечиваем соответствие всех деталей нормам ГОСТ и СТО</p>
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
                <p>
                  Контролируем точность, исключая коллизии и ошибки при сборке
                </p>
              </div>
            </div>
            <div>
              <p>
                Точная проработка узлов и схем армирования позволяет существенно
                снизить расход материалов и избежать ошибок на строительной
                площадке.
              </p>
              <p>
                Мы используем современные программные комплексы и
                BIM-моделирование, что обеспечивает высокое качество проектной
                документации и ускоряет согласования с заказчиками и
                контролирующими органами.
              </p>
              <p>
                Наша команда опытных инженеров гарантирует продуманность
                решений, надежность конструкции и экономию средств.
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
                    Анализируем чертежи КМ, оцениваем объём и сроки, формируем
                    предложение.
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
                    2. Подписание договора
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
                    Закрепляем ключевые условия сотрудничества и согласовываем
                    график работ.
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
                    3. Построение 3D-модели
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
                    Создаём детальную 3D-модель всех металлоконструкций на
                    основе утверждённого проекта КМ.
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
                    4. Генерация чертежей и спецификаций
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
                    Получаем комплект деталировочных чертежей из 3D-модели: на
                    сборочные единицы, узлы, монтаж, спецификации.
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
                    5. Выдача заказчику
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
                    Передаём итоговую документацию в удобном формате, готовую к
                    запуску в производство.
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
