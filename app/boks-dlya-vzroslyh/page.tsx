import type { Metadata } from "next";
import Link from "next/link";
import { LandingHero, LandingSection, InfoCards, LandingFaq, LandingMidCta } from "@/components/LandingPage";
import BoxingSchedule from "@/components/BoxingSchedule";
import AthletesBlock, { ATHLETES_BOXING } from "@/components/AthletesBlock";
import Pricing from "@/components/Pricing";
import FinalCta from "@/components/FinalCta";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";
import pricingJson from "@/data/pricing.json";

const URL = "https://www.bjj59.ru/boks-dlya-vzroslyh";
const TITLE = "Бокс для взрослых в Перми — секция с нуля, с 14 лет | GS academy";
const DESCRIPTION =
  "Секция бокса для взрослых в Перми: можно новичкам и девушкам, взрослая группа с 14 лет, расписание, цены. Первое занятие бесплатно, экипировку выдадим на месте. Мотовилиха, ул. Аркадия Гайдара 8б.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "бокс для взрослых Пермь",
    "секция бокса для взрослых Пермь",
    "бокс для начинающих Пермь",
    "бокс с нуля Пермь",
    "женский бокс Пермь",
    "бокс Мотовилиха",
    "GS academy бокс",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/boxing.jpg", alt: "Бокс для взрослых в Перми — GS academy" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/boxing.jpg"] },
};

// Факты: взрослая группа с 14 лет — слова владельца 23.12.2026; «с нуля», «18 до 50+», экипировка —
// app/vzroslym/page.tsx, app/dlya-zhenshchin/page.tsx, app/deti/page.tsx; цены — data/pricing.json;
// расписание — lib/schedule.ts (живые данные, бокс не «детский»); спортсмен — components/Results.tsx.
// Про спарринги у взрослых на сайте ничего нет — не упоминаем.
const single = pricingJson.find((p) => p.id === "single");
const eight = pricingJson.find((p) => p.id === "eight");
const monthly = pricingJson.find((p) => p.id === "monthly");

const whatIs = [
  {
    title: "С нуля",
    desc: "Опыт и физическая подготовка не нужны: большинство учеников начинали с нуля. Тренер подберёт группу под ваш уровень и подстроит нагрузку.",
  },
  {
    title: "Форма и голова",
    desc: "Нагрузка на всё тело и перезагрузка за час: подтянуть мышцы и сжечь лишний жир без скучных тренажёров и беговой дорожки.",
  },
  {
    title: "Для всех взрослых",
    desc: "Взрослая группа — с 14 лет. Тренируются люди от 18 до 50+ лет, парни и девушки.",
  },
];

const faq = [
  {
    q: "Можно ли начинать бокс новичку?",
    a: "Да. Опыт и физическая подготовка не нужны: берём с нуля, тренер подбирает группу под ваш уровень и подстраивает нагрузку.",
  },
  {
    q: "С какого возраста взрослая группа?",
    a: "С 14 лет. Для детей до 14 лет есть отдельные группы бокса 6–9 и 10–14 лет — подробности на странице «Бокс для детей».",
  },
  {
    q: "Можно ли девушкам?",
    a: "Да. Для девушек есть отдельная раздевалка и душевые; на бесплатное пробное можно прийти с подругой. Подробнее — на странице «Единоборства для девушек и женщин».",
  },
  {
    q: "Не поздно ли начинать в 30 или 40 лет?",
    a: "У нас тренируются люди от 18 до 50+ лет, вы будете заниматься в группе по своему уровню. Разбор — в статье «Единоборства после 30 и 40 лет».",
  },
  {
    q: "Нужна ли своя экипировка?",
    a: "Нет. Если есть свои перчатки — возьмите; если нет, на первом занятии всё выдадим. С собой — спортивная одежда, вода и сменная обувь (тапочки или сланцы), чтобы дойти от гардероба до раздевалки и зала.",
  },
  {
    q: "Сколько стоит бокс?",
    a: `Первое занятие — бесплатно. Дальше: разовое занятие — ${single?.price} ${single?.unit}, абонемент на 8 занятий — ${eight?.price} ${eight?.unit}, абонемент на месяц — ${monthly?.price} ${monthly?.unit}. Все тарифы — на странице «Цены».`,
  },
  {
    q: "Сколько длится занятие?",
    a: "Для взрослых — 1,5 часа.",
  },
  {
    q: "Есть ли персональные тренировки по боксу?",
    a: "Да, персональные тренировки есть — условия и цены на странице «Персональные тренировки».",
  },
];

const links = [
  { href: "/boxing", label: "Бокс — направление для детей и взрослых" },
  { href: "/vzroslym", label: "Единоборства для взрослых с нуля" },
  { href: "/dlya-zhenshchin", label: "Единоборства для девушек и женщин" },
  { href: "/samooborona-dlya-zhenshchin", label: "Самооборона для женщин" },
  { href: "/personalnye-trenirovki", label: "Персональные тренировки" },
  { href: "/boks-dlya-detey", label: "Бокс для детей" },
  { href: "/schedule", label: "Расписание тренировок" },
  { href: "/ceny", label: "Цены на тренировки" },
  { href: "/blog/edinoborstva-posle-30-i-40", label: "Статья: единоборства после 30 и 40 лет" },
];

export default function AdultBoxingPage() {
  return (
    <>
      <LandingHero
        title="Бокс для взрослых"
        tagline="Бокс · С нуля · Взрослая группа с 14 лет"
        text="Секция бокса для взрослых на Мотовилихе: техника, форма, перезагрузка. Новичкам и девушкам можно, тренер подберёт группу под ваш уровень."
        bullets={["Первое занятие бесплатно", "Экипировку на первое занятие выдадим на месте", "Тренируются люди от 18 до 50+ лет"]}
        source="Бокс для взрослых"
        ctaLabel="Записаться на бесплатное занятие →"
        image="/boxing.jpg"
      />
      <LandingSection
        eyebrow="Кому подходит"
        title="Бокс для взрослых:"
        accentWord="начать можно с нуля"
        lead="Занятия идут на ул. Аркадия Гайдара 8б, в Мотовилихинском районе (Городские Горки)."
      >
        <InfoCards items={whatIs} />
      </LandingSection>
      <LandingMidCta source="Бокс для взрослых — CTA середина 1" />
      <BoxingSchedule audience="adults" />
      <LandingMidCta source="Бокс для взрослых — CTA середина 2" title="Выбрали время? Запишем на пробное" text="Первое занятие бесплатно, экипировку дадим на месте." />
      <Pricing strip="personal" taxBadge="home" />
      <AthletesBlock items={ATHLETES_BOXING} title="Спортсмены" accentWord="GS academy" lead="Результаты в боксе: спортсмены клуба — победители первенства Пермского края, всероссийских и международных турниров. У клуба 100+ золотых медалей и 300+ наград." />
      <LandingSection eyebrow="Вопросы" title="Частые вопросы про" accentWord="бокс для взрослых" tone="navy">
        <LandingFaq items={faq} />
      </LandingSection>
      <section className="py-14 bg-[#0a0a0a] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">Подробнее</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex items-center justify-between gap-3 bg-[#0d0d0d] border border-[#1a1a1a] hover:border-white/20 rounded-xl px-5 py-4 text-gray-200 hover:text-white transition-colors font-semibold text-sm"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta source="Бокс для взрослых, оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Бокс для взрослых" path="/boks-dlya-vzroslyh" />
    </>
  );
}
