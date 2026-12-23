import { Metadata } from "next";
import DirectionPage from "@/components/DirectionPage";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

export const metadata: Metadata = {
  title: "Грэпплинг и борьба в Перми для детей и взрослых | GS academy",
  description:
    "Грэпплинг (грепплинг) и борьба в Перми — GS academy, Мотовилиха, ул. Аркадия Гайдара 8б. Борьба без ударов для детей и взрослых: захваты, броски, партер. Первое занятие бесплатно!",
  keywords: [
    "грэпплинг Пермь",
    "борьба Пермь",
    "борьба для детей Пермь",
    "grappling Пермь",
    "грепплинг Пермь",
    "секция грэпплинга Пермь",
    "борьба без ударов Пермь",
    "грэпплинг для детей Пермь",
    "грэпплинг для взрослых Пермь",
    "GS academy грэпплинг",
  ],
  alternates: { canonical: "https://www.bjj59.ru/grappling" },
  openGraph: {
    title: "Грэпплинг и борьба в Перми для детей и взрослых | GS academy",
    description:
      "Секция грэпплинга и борьбы в Перми для детей и взрослых. Борьба без ударов — техника и стратегия. Первое занятие бесплатно!",
    url: "https://www.bjj59.ru/grappling",
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/grappling.jpg",
        width: 1280,
        height: 853,
        alt: "Грэпплинг в Перми — GS academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Грэпплинг и борьба в Перми для детей и взрослых | GS academy",
    description: "Секция грэпплинга и борьбы в Перми. Первое занятие бесплатно!",
    images: ["/grappling.jpg"],
  },
};

export default function GrapplingPage() {
  return (
    <>
      <DirectionPage
        title="Грэпплинг и борьба"
        shortTitle="Грэпплинг"
        subtitle="Для детей и взрослых"
        tagline="БОРЬБА БЕЗ УДАРОВ — ТЕХНИКА И СТРАТЕГИЯ"
        description="Грэпплинг — вид борьбы без ударов, включающий приёмы захватов, бросков, болевых и удушающих приёмов в партере. Популярен среди спортсменов всех уровней. Развивает силу, гибкость, тактическое мышление и отлично дополняет другие единоборства."
        reasons={[
          {
            title: "Техника над силой",
            desc: "Побеждает тот, кто знает технику. Даже небольшой человек может контролировать более крупного соперника.",
          },
          {
            title: "Партерная работа",
            desc: "Освоите болевые и удушающие приёмы — важнейшие элементы борьбы на земле.",
          },
          {
            title: "Дополнение к другим видам",
            desc: "Грэпплинг отлично дополняет BJJ, ММА и другие единоборства.",
          },
          {
            title: "Соревнования",
            desc: "Активная соревновательная деятельность — краевые, всероссийские и международные турниры.",
          },
        ]}
        emoji="🤼"
        image="/grappling.jpg"
        accent="#6366f1"
      />
      <BreadcrumbsJsonLd name="Грэпплинг" path="/grappling" />
    </>
  );
}
