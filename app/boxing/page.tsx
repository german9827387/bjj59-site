import { Metadata } from "next";
import DirectionPage from "@/components/DirectionPage";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

export const metadata: Metadata = {
  title: "Бокс в Перми — секция для детей и взрослых | GS academy",
  description:
    "Секция бокса в Перми — GS academy, Мотовилиха, ул. Аркадия Гайдара 8б. Профессиональные тренеры, тренировки для детей и взрослых, группы с нуля. Первое занятие бесплатно!",
  keywords: [
    "бокс Пермь",
    "секция бокса Пермь",
    "бокс для детей Пермь",
    "бокс для взрослых Пермь",
    "боксёрская секция Пермь",
    "GS academy бокс",
  ],
  alternates: { canonical: "https://www.bjj59.ru/boxing" },
  openGraph: {
    title: "Бокс в Перми — секция для детей и взрослых | GS academy",
    description:
      "Секция бокса в Перми. Профессиональные тренеры, тренировки для детей и взрослых. Первое занятие бесплатно!",
    url: "https://www.bjj59.ru/boxing",
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/boxing.jpg",
        width: 960,
        height: 1280,
        alt: "Бокс в Перми — GS academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Бокс в Перми — секция для детей и взрослых | GS academy",
    description: "Секция бокса в Перми. Первое занятие бесплатно!",
    images: ["/boxing.jpg"],
  },
};

export default function BoxingPage() {
  return (
    <>
      <DirectionPage
        title="Бокс"
        subtitle="в Перми"
        tagline="СКОРОСТЬ, РЕАКЦИЯ, ХАРАКТЕР"
        description="Секция бокса в GS academy: классический бокс — один из самых популярных и эффективных видов единоборств. Развивает скорость, реакцию, координацию и выносливость. Отличный выбор для тех, кто хочет улучшить физическую форму, научиться самообороне и воспитать характер."
        reasons={[
          {
            title: "Физическая подготовка",
            desc: "Бокс — один из лучших видов спорта для развития всех физических качеств: силы, скорости, выносливости.",
          },
          {
            title: "Реакция и координация",
            desc: "Тренировки развивают быструю реакцию и точную координацию движений.",
          },
          {
            title: "Самооборона",
            desc: "Базовые навыки бокса эффективны в ситуациях реальной самообороны.",
          },
          {
            title: "Психология победителя",
            desc: "Бокс воспитывает дисциплину, стойкость и уверенность в себе.",
          },
        ]}
        emoji="🥊"
        image="/boxing.jpg"
        accent="#818cf8"
      />
      <BreadcrumbsJsonLd name="Бокс" path="/boxing" />
    </>
  );
}
