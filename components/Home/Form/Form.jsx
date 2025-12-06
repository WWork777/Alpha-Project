"use client";
import Image from "next/image";
import "./Form.scss";
import Inputmask from "inputmask";
import { useEffect, useRef, useState } from "react";

export default function Form() {
  const inputRef = useRef(null);
  const [formData, setFormData] = useState({ name: "", phone: "" });
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    Inputmask({ mask: "+7 (999) 999-99-99", showMaskOnHover: false }).mask(
      inputRef.current
    );
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const rawPhone = inputRef.current.inputmask.unmaskedvalue();

    if (!rawPhone || rawPhone.length !== 10) {
      setStatus("Введите корректный номер телефона.");
      return;
    }

    setIsSubmitting(true);
    setStatus("Отправка...");

    try {
      const response = await fetch("/api/send-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("Заявка успешно отправлена!");
        setFormData({ name: "", phone: "", message: "" });
        setShowModal(true);
      } else {
        setStatus("Ошибка при отправке. Попробуйте снова.");
      }
    } catch (error) {
      console.error(error);
      setStatus("Ошибка при отправке. Попробуйте снова.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false); // Закрыть модальное окно
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="form-head">
          <span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.5 5.62512V10.1251C10.5 10.2246 10.4605 10.32 10.3902 10.3903C10.3198 10.4606 10.2245 10.5001 10.125 10.5001H1.875C1.77555 10.5001 1.68017 10.4606 1.60984 10.3903C1.53951 10.32 1.5 10.2246 1.5 10.1251V5.62512C1.49965 5.52652 1.51891 5.42883 1.55665 5.33774C1.59439 5.24664 1.64987 5.16396 1.71985 5.0945L5.46985 1.3445C5.61049 1.20395 5.80118 1.125 6 1.125C6.19883 1.125 6.38952 1.20395 6.53016 1.3445L10.2802 5.0945C10.3501 5.16396 10.4056 5.24664 10.4434 5.33774C10.4811 5.42883 10.5004 5.52652 10.5 5.62512Z"
                fill="#6196FE"
              />
            </svg>
            Контакты
          </span>
          <h2>Связаться с нами</h2>
          <p>
            Заполните форму, чтобы отправить нам сообщение, и&nbsp;мы
            обязательно вам ответим
          </p>
        </div>
        <div className="form-form">
          <div className="group">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <span className="bar"></span>
            <label>Имя</label>
          </div>
          <div className="group">
            <input
              ref={inputRef}
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <span className="bar"></span>
            <label>Телефон</label>
          </div>
          <span className="conf">
            Нажимая на кнопку “отправить заявку”, я соглашаюсь с условиями{" "}
            <a
              href="#"
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#сonfidentiality"
            >
              политики конфиденциальности
            </a>
          </span>
          <button
            type="submit"
            className="link-more"
            href="#"
            disabled={isSubmitting}
          >
            <span>Оставить заявку</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 24 24"
            >
              <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
              />
            </svg>
          </button>
        </div>
      </form>
      {showModal && (
        <div className="modal-tg">
          <div className="modal-tg-content">
            <h2>Заявка отправлена!</h2>
            <p>Мы получили вашу заявку и свяжемся с вами в ближайшее время</p>
            <button onClick={handleCloseModal}>Закрыть</button>
          </div>
        </div>
      )}
    </>
  );
}
