import type { Metadata } from "next";
import Link from "next/link";
import { LandingHero, LandingSection, InfoCards, LandingFaq, LandingMidCta } from "@/components/LandingPage";
import BoxingSchedule from "@/components/BoxingSchedule";
import Pricing from "@/components/Pricing";
import FinalCta from "@/components/FinalCta";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";
import pricingJson from "@/data/pricing.json";
import AthletesBlock, { ATHLETES_BOXING } from "@/components/AthletesBlock";


const URL = "https://www.bjj59.ru/boks-dlya-detey";
const TITLE = "Бокс для детей в Перми — секция, группы 6–9 и 10–14 лет | GS academy";
const DESCRIPTION =
  "Секция бокса для детей в Перми: группы 6–9 и 10–14 лет, расписание, цены. Первое занятие бесплатно, экипировку выдадим на месте. Мотовилиха, ул. Аркадия Гайдара 8б.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "бокс для детей Пермь",
    "секция бокса для детей Пермь",
    "школа бокса для детей Пермь",
    "детский бокс Пермь",
    "бокс для детей Мотовилиха",
    "бокс для ребёнка Пермь",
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
    images: [{ url: "/boxing.jpg", alt: "Бокс для детей в Перми — GS academy" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/boxing.jpg"] },
};

// Факты: возраст и группы — слова владельца 23.12.2026 (3+ — ОФП с элементами бокса и борьбы, бокс 6–9 и 10–14, с 14 — взрослая группа);
// справка, экипировка, безопасность — из app/deti/page.tsx и components/FAQ.tsx;
// цены — data/pricing.json; расписание — lib/schedule.ts (живые данные, бокс + «дети»).
const single = pricingJson.find((p) => p.id === "single");
const eight = pricingJson.find((p) => p.id === "eight");
const monthly = pricingJson.find((p) => p.id === "monthly");

const whatIs = [
  {
    title: "Координация и реакция",
    desc: "Бокс учит держать дистанцию, работать руками и ногами, быстро реагировать. Это тренировка всего тела, а не только ударов.",
  },
  {
    title: "Дисциплина и уверенность",
    desc: "Ребёнок учится слушать тренера, держать режим и доводить упражнение до конца.",
  },
  {
    title: "Группа по возрасту",
    desc: "Дети занимаются с ровесниками: отдельные группы 6–9 и 10–14 лет. Начинающие не участвуют в жёстких спаррингах — акцент на технике.",
  },
];

const faq = [
  {
    q: "С какого возраста можно заниматься боксом?",
    a: "Малыши с 3 лет занимаются в группе 3+ — в основном это общая физическая подготовка с элементами бокса и борьбы. Отдельные группы бокса — 6–9 и 10–14 лет; с 14 лет — взрослая группа. Дети занимаются с ровесниками.",
  },
  {
    q: "Нужна ли своя экипировка?",
    a: "Нет. На первом занятии всё выдадим. Если есть свои перчатки — возьмите. С собой — спортивная одежда, вода и сменная обувь (тапочки или сланцы), чтобы дойти от гардероба до раздевалки и зала.",
  },
  {
    q: "Бокс для ребёнка — это опасно?",
    a: "Травмы случаются в любом спорте, но у нас — минимально. Начинающие не участвуют в жёстких спаррингах, акцент на технике, а не на силе. Тренер рядом на каждом занятии, на тренировках используется защита.",
  },
  {
    q: "Сколько стоит бокс для ребёнка?",
    a: `Первое занятие — бесплатно. Дальше: разовое занятие — ${single?.price} ${single?.unit}, абонемент на 8 занятий — ${eight?.price} ${eight?.unit}, абонемент на месяц — ${monthly?.price} ${monthly?.unit}. Семейный абонемент: первый член семьи — 6 500 ₽, второй и следующие — 5 500 ₽. Все тарифы — на странице «Цены».`,
  },
  {
    q: "Нужна ли физподготовка?",
    a: "Нет. Берём с нуля, подстраиваемся под уровень каждого ребёнка.",
  },
  {
    q: "Сколько длится занятие?",
    a: "Для детей от 6 лет — 1,5 часа.",
  },
  {
    q: "Нужна ли справка от врача?",
    a: "Да, справка от врача для детей нужна обязательно. Но не сразу: её можно принести через некоторое время, когда ребёнок втянется и начнёт ходить регулярно.",
  },
  {
    q: "Что выбрать ребёнку — бокс или борьбу?",
    a: "Бокс — это удары и работа на дистанции, борьба (джиу-джитсу и грэпплинг) — броски, захваты и контроль без ударов. Можно прийти на бесплатное занятие и решить на месте; разбор — в статье «Бокс или борьба: что выбрать ребёнку».",
  },
  {
    q: "Можно ли родителю посмотреть занятие?",
    a: "Да. В зоне ожидания стоят мониторы с видеотрансляцией из залов — родители видят тренировку, не мешая детям.",
  },
];

const links = [
  { href: "/boxing", label: "Бокс — направление для детей и взрослых" },
  { href: "/deti", label: "Единоборства для детей — все группы" },
  { href: "/borba-dlya-detej", label: "Борьба для детей — с 3 лет" },
  { href: "/boks-dlya-vzroslyh", label: "Бокс для взрослых — с 14 лет" },
  { href: "/schedule", label: "Расписание тренировок" },
  { href: "/ceny", label: "Цены на тренировки" },
  { href: "/kak-dobratsya", label: "Как добраться" },
  { href: "/blog/boks-ili-borba-dlya-rebenka", label: "Статья: бокс или борьба — что выбрать ребёнку" },
];

export default function KidsBoxingPage() {
  return (
    <>
      <LandingHero
        title="Бокс для детей"
        tagline="Бокс · Группы 6–9 и 10–14 лет · Малыши с 3 лет"
        text="Секция бокса для детей на Мотовилихе: техника, координация, дисциплина. Дети занимаются с ровесниками, начинающие — без жёстких спаррингов."
        bullets={["Первое занятие бесплатно", "Экипировку на первое занятие выдадим на месте", "Группа подбирается по возрасту и уровню"]}
        source="Бокс для детей"
        ctaLabel="Записать ребёнка на бесплатное занятие →"
        image="/boxing.jpg"
      />
      <LandingSection
        eyebrow="Что даёт бокс"
        title="Бокс для детей:"
        accentWord="техника и характер"
        lead="Детский бокс в GS academy начинается с основ: стойка, дистанция, работа рук и ног. Опыт не нужен — берём с нуля."
      >
        <InfoCards items={whatIs} />
      </LandingSection>
      <LandingMidCta source="Бокс для детей — CTA середина 1" title="Записать ребёнка на бесплатное занятие" text="Подберём группу по возрасту и удобное время." />
      <BoxingSchedule audience="kids" />
      <LandingMidCta source="Бокс для детей — CTA середина 2" title="Выбрали время? Запишем на пробное" text="Первое занятие бесплатно, экипировку дадим на месте." />
      <Pricing taxBadge="home" />
      <AthletesBlock items={ATHLETES_BOXING} accentWord="GS academy" title="Спортсмены" lead="Результаты в боксе: спортсмены клуба — победители первенства Пермского края, всероссийских и международных турниров. У клуба 100+ золотых медалей и 300+ наград." />
      <LandingSection eyebrow="Вопросы родителей" title="Частые вопросы про" accentWord="детский бокс">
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
      <FinalCta source="Бокс для детей, оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Бокс для детей" path="/boks-dlya-detey" />
    </>
  );
}
