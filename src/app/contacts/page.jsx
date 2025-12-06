import Contacts from "../../../components/Contacts/Contacts";
import Form from "../../../components/Home/Form/Form";

export const metadata = {
  title: "Альфа-Проект Контакты",
  description: "Альфа-Проект Контакты",
  alternates: {
    canonical: "",
  },
  keywords: [],
  openGraph: {
    title: "Альфа-Проект Контакты",
    description: "Альфа-Проект Контакты",
    url: ``,
    images: [
      {
        url: `/favicon/favicon-96x96.png`,
        alt: "Альфа-Проект",
      },
    ],
  },
};

export default function MainBlog() {
  return (
    <>
      <Contacts />
      {/* <Form /> */}
    </>
  );
}
