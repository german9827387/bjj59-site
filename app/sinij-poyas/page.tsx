import type { Metadata } from "next";
import Link from "next/link";
import { LandingHero, LandingSection, LandingLinks, LandingCtaButton, LandingFaq } from "@/components/LandingPage";
import BeltRoad from "@/components/BeltRoad";
import { BeltIntroVideos, BeltCourseRequest } from "@/components/BeltMagnet";
import FinalCta from "@/components/FinalCta";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";
import { BELT_ROAD } from "@/lib/programma";

const URL = "https://www.bjj59.ru/sinij-poyas";
const SOURCE = "Дорога к синему поясу (посадочная)";
const TITLE = "Синий пояс в джиу-джитсу (БЖЖ): 12 этапов и список техник | GS academy";
const DESCRIPTION =
  "Дорога к синему поясу в бразильском джиу-джитсу: 12 этапов и полный список техник в кимоно и без кимоно. Бесплатные вводные видео для новичков. Первое занятие в Перми бесплатно.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["синий пояс бжж", "синий пояс джиу-джитсу", "требования на синий пояс бжж", "техники бжж для начинающих", "бжж Пермь"],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/grappling.jpg", alt: "Борьба на тренировке GS academy" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/grappling.jpg"] },
};

const giTotal = BELT_ROAD.gi.reduce((n, s) => n + s.techniques.length, 0);
const nogiTotal = BELT_ROAD.nogi.reduce((n, s) => n + s.techniques.length, 0);

const FAQ_ITEMS = [
  {
    q: "Сколько нужно тренироваться до синего пояса?",
    a: "Единого срока нет: он зависит от того, как часто и регулярно вы занимаетесь, и от решения тренера. Мы не называем сроков заранее и не обещаем пояс к определённой дате. Ориентир по технике — 12 этапов чек-листа на этой странице.",
  },
  {
    q: "Что нужно знать и уметь к синему поясу?",
    a: `Чек-лист на странице разбит на 12 этапов: от подводящих упражнений и стойки до контроля позиций, гардов и выходов из сабмишенов. В нём ${giTotal} техник в кимоно и ${nogiTotal} без кимоно — открыт всем, без регистрации.`,
  },
  {
    q: "Как проходит аттестация на синий пояс?",
    a: "Порядок и условия перехода на следующий пояс определяет тренер: уточните их на занятии. Чек-лист на странице — ориентир по технике, он не заменяет решения тренера.",
  },
  {
    q: "Можно ли начать с нуля и нужно ли своё кимоно?",
    a: "Да, начать можно с нуля — первое занятие в академии бесплатное, экипировку на первое занятие дадим на месте. Подводящие упражнения первого этапа есть в бесплатных вводных видео выше.",
  },
];

export default function SinijPoyasPage() {
  return (
    <>
      <LandingHero
        title="Дорога к синему поясу в БЖЖ"
        tagline="12 этапов · В кимоно и без кимоно"
        text={`Полный чек-лист техник, которые нужно освоить к синему поясу: ${giTotal} в кимоно и ${nogiTotal} без кимоно. Начните с бесплатных вводных видео.`}
        bullets={["Чек-лист открыт всем — без регистрации", "Вводные видео для новичков — бесплатно", "Первое занятие в академии — бесплатно"]}
        source={SOURCE}
        image="/grappling.jpg"
      />

      <LandingSection
        id="intro-videos"
        eyebrow="С чего начать"
        title="Бесплатные вводные видео:"
        accentWord="с чего начать"
        lead="Подводящие упражнения первого этапа — база, на которой держится вся борьба в партере."
        tone="navy"
      >
        <BeltIntroVideos />
      </LandingSection>

      <LandingSection
        eyebrow="Чек-лист"
        title="12 этапов до синего пояса:"
        accentWord="закрытый гард, проход гарда, сайд-контроль, кимура"
        lead="Этапы идут от простого к сложному: подводящие упражнения, стойка, контроль позиций, гарды и выходы из сабмишенов."
      >
        <BeltRoad />
        <div className="text-center mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <LandingCtaButton source={SOURCE}>Записаться на бесплатное занятие</LandingCtaButton>
          <Link href="/programma" className="text-blue-400 text-sm font-semibold hover:underline">
            Программа академии на год →
          </Link>
        </div>
      </LandingSection>

      <LandingSection
        id="full-course"
        eyebrow="Полный курс"
        title="«Дорога к синему поясу»"
        accentWord="с видео"
        lead="Полный курс с видео по всем этапам — в кимоно и без. Оставьте заявку — расскажем, как получить доступ."
        tone="navy"
      >
        <BeltCourseRequest />
        <p className="text-center text-gray-400 text-sm mt-8">
          Хотите тренироваться весь сезон по программе академии из другого города?{" "}
          <Link href="/programma#sezon" className="text-blue-400 font-semibold hover:underline">
            Сезон онлайн →
          </Link>
        </p>
      </LandingSection>

      <LandingSection eyebrow="Вопросы и ответы" title="Синий пояс в БЖЖ:" accentWord="частые вопросы">
        <LandingFaq items={FAQ_ITEMS} />
      </LandingSection>

      <LandingLinks current="/sinij-poyas" />
      <FinalCta source="Дорога к синему поясу (посадочная), оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Дорога к синему поясу" path="/sinij-poyas" />
    </>
  );
}
