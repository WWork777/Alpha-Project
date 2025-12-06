import Image from "next/image";
import Hero from "../../components/Home/Hero/Hero";
import Projects from "../../components/Home/Projects/Projects";
import Form from "../../components/Home/Form/Form";
import Advantages from "../../components/Home/Advantages/Advantages";
import Ymap from "../../components/Ymap/YandexMap";

export const metadata = {
  title: "Альфа проект",
  description: "Альфа проект",
  alternates: {
    canonical: "https://",
  },
  keywords: [
    "архитектура",
    "архитектурные решения",
    "дизайн интерьеров",
    "интерьер дома",
    "интерьер квартиры",
    "уникальный дизайн интерьера",
    "архитектурные проекты под ключ",
    "дизайн дома",
    "дизайн офиса",
    "дизайн помещений",
    "авторский надзор",
    "архитектурное проектирование",
    "современные интерьеры",
    "эксклюзивные интерьеры",
    "услуги дизайнера интерьеров",
    "услуги архитектора",
    "проектирование домов",
    "авторский надзор",
    "загородные дома",
    "дизайн студия",
  ],
  openGraph: {
    title: "Альфа проект",
    description: "Альфа проект",
    url: `https://`,
    images: [
      {
        url: `/favicon/favicon-96x96.png`,
        alt: "Студия Софии Алякиной",
      },
    ],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Advantages />
      <Ymap />
      {/* <Form /> */}
    </>
  );
}
