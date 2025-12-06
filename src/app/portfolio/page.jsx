import Form from "../../../components/Home/Form/Form";
import Portfolio from "../../../components/Portfolio/Portfolio";
import "./MainPort.scss";

export const metadata = {
  title: "Портфолио компании Альфа-Проект",
  description: "Портфолио компании Альфа-Проект",
  alternates: {
    canonical: "",
  },
  keywords: [],
  openGraph: {
    title: "Портфолио компании Альфа-Проект",
    description: "Портфолио компании Альфа-Проект",
    url: ``,
    images: [
      {
        url: `/favicon/favicon-96x96.png`,
        alt: "Альфа-Проект",
      },
    ],
  },
};

export default function MainPortfolio() {
  return (
    <>
      <Portfolio />
      {/* <Form /> */}
    </>
  );
}
