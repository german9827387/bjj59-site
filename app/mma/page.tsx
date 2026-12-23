import { Metadata } from "next";
import DirectionPage from "@/components/DirectionPage";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

export const metadata: Metadata = {
  title: "ММА в Перми — смешанные единоборства | GS academy",
  description:
    "Смешанные единоборства (ММА) в Перми — GS academy, Мотовилиха, ул. Аркадия Гайдара 8б. Бокс, борьба и BJJ в одном. Первое занятие бесплатно!",
  keywords: [
    "ММА Пермь",
    "смешанные единоборства Пермь",
    "MMA Пермь",
    "секция ММА Пермь",
    "ММА для взрослых Пермь",
    "ММА для детей Пермь",
    "бои без правил Пермь",
    "GS academy ММА",
  ],
  alternates: { canonical: "https://www.bjj59.ru/mma" },
  openGraph: {
    title: "ММА в Перми — смешанные единоборства | GS academy",
    description:
      "Смешанные единоборства ММА в Перми. Бокс, борьба и BJJ в одном зале. Первое занятие бесплатно!",
    url: "https://www.bjj59.ru/mma",
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/mma-photo.jpg",
        width: 900,
        height: 562,
        alt: "ММА в Перми — GS academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ММА в Перми — смешанные единоборства | GS academy",
    description: "Смешанные единоборства ММА в Перми. Первое занятие бесплатно!",
    images: ["/mma-photo.jpg"],
  },
};

export default function MMAPage() {
  return (
    <>
      <DirectionPage
        title="ММА (смешанные единоборства)"
        shortTitle="Смешанные единоборства"
        subtitle="ММА в Перми"
        tagline="СИЛА, ТЕХНИКА, СТРАТЕГИЯ — ВСЁ В ОДНОМ"
        description="ММА — это современное и универсальное боевое искусство, в котором сочетаются элементы бокса, борьбы, джиу-джитсу. Здесь важна не только физическая подготовка, но и тактическое мышление. Мы создаём атмосферу, где каждый может раскрыть свой потенциал и превзойти себя."
        reasons={[
          {
            title: "Универсальность",
            desc: "Сочетание лучших техник из бокса, борьбы и BJJ для всестороннего развития.",
          },
          {
            title: "Физическая форма",
            desc: "Комплексные тренировки развивают силу, выносливость, скорость и координацию.",
          },
          {
            title: "Самозащита",
            desc: "Реальные навыки самообороны для применения в жизни.",
          },
          {
            title: "Тактическое мышление",
            desc: "Развитие стратегического подхода в поединке и в жизни.",
          },
        ]}
        emoji="🥊"
        image="/мма.jpg"
        accent="#06b6d4"
      />
      <BreadcrumbsJsonLd name="ММА" path="/mma" />
    </>
  );
}
