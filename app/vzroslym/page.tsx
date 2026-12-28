import type { Metadata } from "next";
import { LandingHero, LandingSection, InfoCards, LandingLinks, LandingMidCta } from "@/components/LandingPage";
import { LandingSchedule } from "@/components/LandingSchedule";
import FAQ from "@/components/FAQ";
import Pricing from "@/components/Pricing";
import FinalCta from "@/components/FinalCta";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

const URL = "https://www.bjj59.ru/vzroslym";
const TITLE = "Бокс и единоборства для взрослых с нуля в Перми | GS academy";
const DESCRIPTION =
  "Бокс, джиу-джитсу и грэпплинг для взрослых в Перми: можно начать с нуля, в 30 и в 40+. Группа по уровню, экипировка на месте, первое занятие бесплатно. Мотовилиха, ул. Аркадия Гайдара 8б.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "единоборства для взрослых Пермь",
    "единоборства для начинающих Пермь",
    "единоборства с нуля Пермь",
    "бокс для взрослых Пермь",
    "джиу-джитсу для взрослых Пермь",
    "единоборства после 30 Пермь",
    "единоборства после 40 Пермь",
    "GS academy взрослые",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/gym7.jpg", alt: "Единоборства для взрослых в Перми — GS academy" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/gym7.jpg"] },
};

// Тексты — из существующих материалов сайта: components/ForWhom.tsx
// (вкладка «Для взрослых») и components/FAQ.tsx.
const benefits = [
  {
    title: "Здоровая спина и суставы",
    desc: "Целый день за компьютером? Разомни спину и суставы, снимай зажимы. Уходишь бодрым, а не «разбитым».",
  },
  {
    title: "Перезагрузка головы за одну тренировку",
    desc: "Устал от дедлайнов и напряжения? На ковре забудешь о проблемах — лучше, чем отпуск.",
  },
  {
    title: "Подтянуть тело",
    desc: "Подтянуть мышцы и сжечь лишний жир без скучных тренажёров и беговой дорожки.",
  },
];

export default function AdultsPage() {
  return (
    <>
      <LandingHero
        title="Единоборства для взрослых с нуля"
        tagline="Бокс · Джиу-джитсу · Грэпплинг — для новичков, в 30 и в 40+"
        text="Опыт и физическая подготовка не нужны: большинство наших учеников начинали с нуля. Тренер подберёт группу под ваш уровень и подстроит нагрузку."
        bullets={["Первое занятие бесплатно", "Экипировку дадим на месте", "Тренируются люди от 18 до 50+ лет"]}
        source="Взрослые (посадочная)"
        image="/gym7.jpg"
      />
      <LandingSection
        eyebrow="Для чего приходят взрослые"
        title="Начать с нуля — это"
        accentWord="нормально"
        lead="Нужен ли опыт? Нет. Тренер подберёт группу под ваш уровень — от абсолютных новичков до продвинутых. Главное — желание."
      >
        <InfoCards items={benefits} />
      </LandingSection>
      {/* Вопросы 30+/40+. Разметка FAQPage в варианте adults не выводится (она
          есть только в общем блоке главной), так что дублей на странице нет. */}
      <FAQ variant="adults" />
      <LandingMidCta source="Взрослые — CTA середина 1" />
      <LandingSchedule
        audience="adults"
        eyebrow="Расписание"
        title="Расписание групп для"
        accentWord="взрослых"
        lead="Занятия идут на ул. Аркадия Гайдара 8б, в Мотовилихинском районе (Городские Горки). У групп с пометкой «от 10 лет» возрастной порог указан в самом расписании."
      />
      <LandingMidCta source="Взрослые — CTA середина 2" title="Выбрали время? Запишем на пробное" text="Первое занятие бесплатно, экипировку дадим на месте." />
      <Pricing strip="personal" taxBadge="home" />
      <LandingLinks current="/vzroslym" />
      <FinalCta source="Взрослые (посадочная), оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Взрослым" path="/vzroslym" />
    </>
  );
}
