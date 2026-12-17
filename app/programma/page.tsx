import type { Metadata } from "next";
import Link from "next/link";
import { LandingHero, LandingSection, InfoCards, LandingLinks, LandingCtaButton } from "@/components/LandingPage";
import ProgrammaTracks from "@/components/ProgrammaTracks";
import FinalCta from "@/components/FinalCta";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";
import { currentBlock } from "@/lib/programma";
import { SeasonForm } from "@/components/SeasonOnline";

const URL = "https://www.bjj59.ru/programma";
const SOURCE = "Программа на год (посадочная)";
const TITLE = "Программа БЖЖ на год: темы по месяцам | GS academy, Пермь";
const DESCRIPTION =
  "Программа бразильского джиу-джитсу на год в кимоно и без кимоно: от стойки и контроля позиций до гардов и выходов из сабмишенов. Пропустили тренировку — тема на платформе. Первое занятие бесплатно.";

// «Сейчас в академии» зависит от месяца: страница пересобирается раз в час,
// иначе статическая сборка навсегда запомнила бы месяц деплоя.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["программа бжж", "программа джиу-джитсу", "программа тренировок бжж", "бжж без кимоно программа", "джиу-джитсу Пермь"],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/gym7.jpg", alt: "Зал GS academy в Перми" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/gym7.jpg"] },
};

const reasons = [
  {
    title: "Пропустил тренировку — посмотрел на платформе",
    desc: "У учеников академии есть личный кабинет с видео по темам программы. Заболели или уехали — тема месяца не потеряется.",
  },
  {
    title: "Одна тема — целый месяц",
    desc: "Каждый блок разбирается несколько недель: техника, связки, защита. Новичок и опытный ученик идут по одной теме, каждый на своём уровне.",
  },
  {
    title: "В кимоно и без кимоно",
    desc: "Две параллельные программы: классическое джиу-джитсу в ги и ноу-ги с упором на борьбу, атаки на ноги и фронт-хэдлок.",
  },
];

export default function ProgrammaPage() {
  const now = new Date();
  const gi = currentBlock(now, "gi");
  const nogi = currentBlock(now, "nogi");

  return (
    <>
      <LandingHero
        title="Программа БЖЖ на год"
        tagline="В кимоно · Без кимоно · Темы по месяцам"
        text={`Сейчас в академии: ${gi.title.toLowerCase()} (${gi.monthLabel.toLowerCase()}). Каждый месяц — своя тема, за год проходим весь базовый арсенал джиу-джитсу.`}
        bullets={["Первое занятие бесплатно", "Пропустил тренировку — посмотрел на платформе", "Группы по уровню: с нуля и для опытных"]}
        source={SOURCE}
        image="/gym7.jpg"
      />

      <LandingSection
        id="sezon"
        eyebrow="Сезон онлайн"
        title="Тренируйтесь по программе"
        accentWord="из любого города"
        lead="Весь сезон по программе GS academy: каждый месяц — блок, который сейчас проходит академия, в кимоно и без."
        tone="navy"
      >
        <div className="max-w-3xl mx-auto text-center" data-testid="season-block">
          <div className="grid sm:grid-cols-2 gap-3 mb-8 text-left">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3">
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">В кимоно · {gi.monthLabel.toLowerCase()}</p>
              <p className="text-white font-bold">{gi.title}</p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3">
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Без кимоно · {nogi.monthLabel.toLowerCase()}</p>
              <p className="text-white font-bold">{nogi.title}</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-6">Оставьте заявку — расскажем, как присоединиться.</p>
          <a
            href="#sezon-forma"
            data-testid="season-cta"
            className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3.5 px-8 rounded-md text-sm hover:opacity-90 transition-opacity"
          >
            Заниматься по программе онлайн
          </a>
        </div>
      </LandingSection>

      <LandingSection
        eyebrow="Программа на год"
        title="Что изучаем"
        accentWord="по месяцам"
        lead="Год в академии начинается в сентябре со стойки и заканчивается в августе выходами из сабмишенов."
      >
        <ProgrammaTracks currentIds={{ gi: gi.id, nogi: nogi.id }} />
      </LandingSection>

      <LandingSection eyebrow="Как это работает" title="Тренировки и" accentWord="платформа" tone="navy">
        <InfoCards items={reasons} />
        <div className="text-center mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <LandingCtaButton source={SOURCE}>Записаться на бесплатное занятие</LandingCtaButton>
          <Link href="/sinij-poyas" className="text-blue-400 text-sm font-semibold hover:underline">
            Дорога к синему поясу: бесплатные вводные видео →
          </Link>
        </div>
      </LandingSection>

      <LandingSection
        eyebrow="Сезон онлайн"
        title="Заявка на занятия"
        accentWord="по программе"
        lead="Сами, с партнёром или всей секцией. Оставьте заявку — расскажем, как присоединиться."
      >
        <SeasonForm />
      </LandingSection>

      <LandingLinks current="/programma" />
      <FinalCta source="Программа на год (посадочная), оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Программа БЖЖ на год" path="/programma" />
    </>
  );
}
