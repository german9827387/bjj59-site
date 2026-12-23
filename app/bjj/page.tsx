import { Metadata } from "next";
import Link from "next/link";
import DirectionPage from "@/components/DirectionPage";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

export const metadata: Metadata = {
  title: "Бразильское джиу-джитсу (БЖЖ, BJJ) в Перми | GS academy",
  description:
    "Бразильское джиу-джитсу (БЖЖ, BJJ) в Перми — GS academy, Мотовилиха, ул. Аркадия Гайдара 8б. Тренировки для детей с 3 лет и взрослых, 6 чёрных поясов Alliance. Первое занятие бесплатно!",
  keywords: [
    "бразильское джиу-джитсу Пермь",
    "BJJ Пермь",
    "БЖЖ Пермь",
    "джиу-джитсу Пермь",
    "BJJ для детей Пермь",
    "BJJ для взрослых Пермь",
    "что такое бразильское джиу-джитсу",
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
        description="Бразильское джиу-джитсу (БЖЖ, BJJ) — это боевое искусство, которое позволяет побеждать соперника за счёт техники, гибкости и стратегии, а не грубой физической силы. Если вы ищете способ укрепить тело, развить уверенность в себе, научиться защищаться в дружной атмосфере — занятия джиу-джитсу в нашей академии идеальный выбор!"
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
      <section className="py-14 bg-[#0a0a0a] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/sinij-poyas"
            className="group block bg-[#0d0d0d] border border-blue-500/30 hover:border-blue-500/60 rounded-2xl p-6 transition-colors"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400 mb-2">Бесплатно</p>
            <h2 className="text-white font-black text-xl mb-2">Дорога к синему поясу</h2>
            <p className="text-gray-400 text-sm">12 этапов и чек-лист техник. Начните с бесплатных вводных видео →</p>
          </Link>
          <Link
            href="/programma"
            className="group block bg-[#0d0d0d] border border-[#1a1a1a] hover:border-white/20 rounded-2xl p-6 transition-colors"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-2">Программа</p>
            <h2 className="text-white font-black text-xl mb-2">Программа БЖЖ на год</h2>
            <p className="text-gray-400 text-sm">Темы по месяцам в кимоно и без кимоно →</p>
          </Link>
        </div>
      </section>
      <BreadcrumbsJsonLd name="БЖЖ" path="/bjj" />
    </>
  );
}
