import { Metadata } from "next";
import DirectionPage from "@/components/DirectionPage";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

export const metadata: Metadata = {
  title: "Бразильское джиу-джитсу (БЖЖ, BJJ) в Перми | GS academy",
  description:
    "Бразильское джиу-джитсу (БЖЖ, BJJ) в Перми — GS academy. Тренировки для детей с 3 лет и взрослых, 6 чёрных поясов Alliance. Первое занятие бесплатно!",
  keywords: [
    "бразильское джиу-джитсу Пермь",
    "BJJ Пермь",
    "БЖЖ Пермь",
    "джиу-джитсу Пермь",
    "BJJ для детей Пермь",
    "BJJ для взрослых Пермь",
    "секция джиу-джитсу Пермь",
    "GS academy BJJ",
  ],
  alternates: { canonical: "https://www.bjj59.ru/bjj" },
  openGraph: {
    title: "Бразильское джиу-джитсу (БЖЖ, BJJ) в Перми | GS academy",
    description:
      "Тренировки БЖЖ (BJJ) для детей с 3 лет и взрослых в Перми. 6 чёрных поясов, члены команды Alliance. Первое занятие бесплатно!",
    url: "https://www.bjj59.ru/bjj",
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/bjj.jpg",
        width: 1280,
        height: 853,
        alt: "Бразильское джиу-джитсу в Перми — GS academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Бразильское джиу-джитсу (БЖЖ, BJJ) в Перми | GS academy",
    description: "Тренировки БЖЖ (BJJ) для детей с 3 лет и взрослых в Перми. Первое занятие бесплатно!",
    images: ["/bjj.jpg"],
  },
};

export default function BJJPage() {
  return (
    <>
      <DirectionPage
        title="Бразильское Джиу-Джитсу (БЖЖ, BJJ)"
        shortTitle="Бразильское Джиу-Джитсу"
        subtitle="Для детей с 3 лет и взрослых"
        tagline="ОСНОВЫ ДЖИУ-ДЖИТСУ: СИЛА ТЕХНИКИ ПРОТИВ СИЛЫ МЫШЦ"
        description="Бразильское джиу-джитсу — это боевое искусство, которое позволяет побеждать соперника за счёт техники, гибкости и стратегии, а не грубой физической силы. Если вы ищете способ укрепить тело, развить уверенность в себе, научиться защищаться в дружной атмосфере — занятия джиу-джитсу в нашей академии идеальный выбор!"
        reasons={[
          {
            title: "Эффективность",
            desc: "Даже человек небольшого телосложения сможет противостоять сопернику благодаря правильной технике.",
          },
          {
            title: "Для продвинутых",
            desc: "Если у вас есть опыт, мы предлагаем группы и индивидуальные тренировки для совершенствования навыков.",
          },
          {
            title: "Самозащита",
            desc: "Умение постоять за себя в реальных жизненных ситуациях.",
          },
          {
            title: "Психологическая устойчивость",
            desc: "Повышенная концентрация внимания и самоконтроль.",
          },
        ]}
        emoji="🥋"
        image="/bjj.jpg"
        accent="#3b82f6"
      />
      <BreadcrumbsJsonLd name="БЖЖ" path="/bjj" />
    </>
  );
}
