import { Metadata } from "next";
import DirectionPage from "@/components/DirectionPage";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LandingSection, InfoCards, LandingFaq } from "@/components/LandingPage";
import pricing from "@/data/pricing.json";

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

/** Цена и состав тарифа — из data/pricing.json, чтобы тексты не расходились с блоком цен. */
function plan(id: string) {
  const p = pricing.find((x) => x.id === id);
  if (!p) throw new Error(`boxing: нет тарифа ${id} в data/pricing.json`);
  return p;
}
const monthly = plan("monthly");
const eight = plan("eight");
const single = plan("single");

const AGE_GROUPS = [
  { title: "Дети 3–5 лет", meta: "Группа 3+", desc: "Малыши с 3 лет занимаются в группе 3+ — в основном общая физическая подготовка с элементами бокса и борьбы." },
  { title: "Дети 6–9 лет", meta: "Детский бокс", desc: "Отдельная группа бокса для ребят от 6 до 9 лет." },
  { title: "Дети 10–14 лет", meta: "Детский бокс", desc: "Следующая детская группа — для ребят от 10 до 14 лет." },
  { title: "С 14 лет — взрослая группа", meta: "Взрослые", desc: "После 14 лет занимаются во взрослой группе — и новички, и те, кто пришёл с опытом." },
];

const FAQ_ITEMS = [
  {
    q: "Сколько стоит секция бокса в Перми?",
    a: `Абонемент на месяц — ${monthly.price} ${monthly.unit} (3 занятия в неделю), абонемент на 8 занятий — ${eight.price} ${eight.unit}, разовое занятие — ${single.price} ${single.unit}. Первое занятие бесплатно. Актуальные цены и скидки (семейный абонемент, несколько месяцев сразу) — в блоке с ценами ниже; для вашей группы стоимость подскажем при записи.`,
  },
  {
    q: "С какого возраста можно заниматься боксом?",
    a: "Малыши с 3 лет занимаются в группе 3+ — в основном общая физическая подготовка с элементами бокса и борьбы. Отдельные группы бокса — 6–9 и 10–14 лет; с 14 лет — взрослая группа.",
  },
  {
    q: "Нужна ли своя экипировка?",
    a: "На первое занятие экипировку дадим на месте — покупать ничего не нужно. Возьмите спортивную одежду, воду и сменную обувь, чтобы дойти до зала. Если решите продолжать, тренер подскажет, что стоит купить своё.",
  },
  {
    q: "Можно ли начать с нуля? Берёте ли девушек?",
    a: "Да. Опыт и физическая подготовка не нужны: группу подберут под ваш уровень. Девушки и женщины занимаются так же, как и все, — подробнее на странице про единоборства для девушек.",
  },
  {
    q: "Есть ли бесплатное пробное занятие по боксу?",
    a: "Да, первое занятие бесплатное. Вы знакомитесь с тренером, пробуете базовые движения, и вместе выбираете подходящую группу. Записаться можно кнопкой на странице.",
  },
];

const BOXING_LINKS = [
  { href: "/boks-dlya-detey", label: "Бокс для детей в Перми" },
  { href: "/vzroslym", label: "Единоборства для взрослых с нуля" },
  { href: "/dlya-zhenshchin", label: "Единоборства для девушек и женщин" },
  { href: "/personalnye-trenirovki", label: "Персональные тренировки по боксу" },
];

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
      >
        <LandingSection
          eyebrow="Для кого"
          title="Секция бокса в Перми —"
          accentWord="для детей и взрослых"
          lead="Занятия идут на ул. Аркадия Гайдара 8б, в Мотовилихинском районе. Группы поделены по возрасту."
        >
          <InfoCards items={AGE_GROUPS} />
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-10 max-w-4xl mx-auto">
            {BOXING_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex items-center justify-between gap-3 bg-[#0d0d0d] border border-[#1a1a1a] hover:border-white/20 rounded-xl px-5 py-4 text-gray-200 hover:text-white transition-colors"
                >
                  <span className="font-semibold text-sm">{l.label}</span>
                  <ArrowRight size={15} className="shrink-0 text-gray-500 group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
            ))}
          </ul>
        </LandingSection>
        <LandingSection eyebrow="Вопросы и ответы" title="Бокс в Перми:" accentWord="частые вопросы" tone="navy">
          <LandingFaq items={FAQ_ITEMS} />
        </LandingSection>
      </DirectionPage>
      <BreadcrumbsJsonLd name="Бокс" path="/boxing" />
    </>
  );
}
