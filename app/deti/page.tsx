import type { Metadata } from "next";
import Link from "next/link";
import { LandingHero, LandingSection, InfoCards, LandingFaq, LandingLinks } from "@/components/LandingPage";
import { KidsGroups, LandingSchedule } from "@/components/LandingSchedule";
import Pricing from "@/components/Pricing";
import FinalCta from "@/components/FinalCta";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

const URL = "https://www.bjj59.ru/deti";
const TITLE = "Единоборства для детей в Перми — с 3 лет | GS academy";
const DESCRIPTION =
  "Бокс и джиу-джитсу для детей в Перми: группы от 3 лет, 6–9 и 10–14 лет, расписание, цены. Первое занятие бесплатно. Мотовилиха, ул. Аркадия Гайдара 8б.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "единоборства для детей Пермь",
    "бокс для детей Пермь",
    "джиу-джитсу для детей Пермь",
    "борьба для детей Пермь",
    "секция единоборств для ребёнка Пермь",
    "секция для ребёнка 3 года Пермь",
    "GS academy дети",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/gym1.jpg", alt: "Единоборства для детей в Перми — GS academy" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/gym1.jpg"] },
};

// Тексты ниже — из существующих материалов сайта: components/ForWhom.tsx
// (вкладка «Для детей»), components/FAQ.tsx, data/pricing.json.
const benefits = [
  {
    title: "Меньше гаджетов — больше развития",
    desc: "Дети меньше сидят за планшетом, больше двигаются и развивают внимание, координацию и ловкость через игры и единоборства.",
  },
  {
    title: "Родителям спокойно",
    desc: "Мягкое покрытие, защита на тренировках и тренер рядом на каждом занятии.",
  },
  {
    title: "Сильное тело",
    desc: "Через игровые упражнения и единоборства ребёнок укрепляет мышцы, осанку и выносливость, становится активным и уверенным.",
  },
];

const faq = [
  {
    q: "Со скольки лет берёте детей?",
    a: "С 3 лет. Есть группы 3+, 6–9 и 10–14 лет: дети занимаются с ровесниками, в комфортном темпе.",
  },
  {
    q: "Мой ребёнок маленький (3–5 лет) — не рано ли?",
    a: "Нет, в этом возрасте как раз самое время. У малышей занятия проходят в игровой форме: гимнастика, координация, базовые движения. Никакого контактного спарринга — только развитие и удовольствие.",
  },
  {
    q: "Насколько это безопасно?",
    a: "Травмы случаются в любом спорте, но у нас — минимально. Начинающие не участвуют в жёстких спаррингах. Акцент всегда на технике, а не на силе. Тренеры с педагогическим образованием контролируют каждое занятие.",
  },
  {
    q: "Нужна ли физподготовка?",
    a: "Нет. Берём с нуля, подстраиваемся под уровень каждого ребёнка.",
  },
  {
    q: "Что взять с собой на первую тренировку?",
    a: "Только спортивную одежду и воду. Экипировку на первое занятие мы предоставляем бесплатно. Дальше — только если захотите купить своё.",
  },
  {
    q: "Что включает семейный абонемент?",
    a: "Семейный абонемент — это папа (или мама) + ребёнок по специальной цене. Каждый занимается в своей группе, но в одном зале. Первый член семьи — 6 500 ₽, второй и следующие — 5 500 ₽.",
  },
];

export default function KidsPage() {
  return (
    <>
      <LandingHero
        title="Единоборства для детей"
        tagline="Бокс · Джиу-джитсу · Борьба — с 3 лет"
        text="Детские группы по возрасту: 3+, 6–9 и 10–14 лет. Тренеры с педагогическим образованием, мягкое покрытие и защита на каждом занятии."
        bullets={["Первое занятие бесплатно", "Экипировку на первое занятие дадим на месте", "Группа подбирается по возрасту и уровню"]}
        source="Дети (посадочная)"
        ctaLabel="Записать ребёнка на бесплатное занятие →"
        image="/gym1.jpg"
      />
      <div className="bg-[#0a0a0a] px-4 sm:px-6 lg:px-8 pb-2">
        <Link
          href="/nalogovyj-vychet"
          className="block max-w-4xl mx-auto text-center rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] px-5 py-3 text-sm text-emerald-200 hover:bg-emerald-500/10 transition-colors"
        >
          Родителям: вычет 13% за ребёнка до 18 лет и студента-очника до 24 →
        </Link>
      </div>
      <LandingSection eyebrow="Что получает ребёнок" title="Зачем ребёнку" accentWord="единоборства">
        <InfoCards items={benefits} />
      </LandingSection>
      <KidsGroups />
      <LandingSchedule
        audience="kids"
        eyebrow="Расписание"
        title="Расписание детских"
        accentWord="групп"
        lead="Занятия идут на ул. Аркадия Гайдара 8б, в Мотовилихинском районе (Городские Горки)."
      />
      <Pricing />
      <LandingSection eyebrow="Вопросы родителей" title="Частые вопросы" accentWord="родителей">
        <LandingFaq items={faq} />
      </LandingSection>
      <LandingLinks current="/deti" />
      <FinalCta source="Дети (посадочная), оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Дети" path="/deti" />
    </>
  );
}
