import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Footprints, Car, Clock } from "lucide-react";
import { LandingHero, LandingSection, InfoCards, LandingFaq, LandingMidCta } from "@/components/LandingPage";
import FinalCta from "@/components/FinalCta";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";
import Reveal from "@/components/Reveal";
import AthletesBlock, { ATHLETES_WORLD_RUSSIA } from "@/components/AthletesBlock";
import settingsJson from "@/data/settings.json";

const URL = "https://www.bjj59.ru/edinoborstva-motoviliha";
const TITLE = "Бокс и секции единоборств в Мотовилихе — для детей и взрослых | GS academy";
const DESCRIPTION =
  "Бокс и секции единоборств в Мотовилихе (Пермь): джиу-джитсу, грэпплинг и бокс для детей и взрослых. ул. Аркадия Гайдара 8б, Городские Горки, 3 минуты пешком от ТЦ КИТ, бесплатная парковка. Первое занятие бесплатно.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "единоборства Мотовилиха",
    "бокс Мотовилиха",
    "секции для детей Мотовилиха",
    "секция единоборств Мотовилиха Пермь",
    "единоборства Городские Горки",
    "борьба Мотовилиха",
    "GS academy Мотовилиха",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/gym2.jpg", alt: "Единоборства в Мотовилихе — GS academy, Пермь" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/gym2.jpg"] },
};

const { contacts } = settingsJson;

// Факты: адрес, район, ТЦ КИТ, парковка, часы — components/Footer.tsx, app/kak-dobratsya/page.tsx,
// data/settings.json (90 мест парковки); направления и возрасты — app/deti, /vzroslym, /boxing,
// слова владельца 23.12.2026 (бокс 6–9 и 10–14, малыши 3+ — ОФП с элементами бокса и борьбы). Времён в пути до зала на сайте нет — не указываем.
const directions = [
  {
    title: "Дети: джиу-джитсу и грэпплинг с 3 лет",
    desc: "Группы 3+, 6–9 и 10–14 лет. Борьба без ударов: броски, захваты, контроль. Малышам 3–5 лет — занятия в игровой форме.",
  },
  {
    title: "Бокс для детей",
    desc: "Отдельные группы бокса 6–9 и 10–14 лет; малыши с 3 лет — группа 3+ с общей подготовкой и элементами бокса и борьбы. Начинающие — без жёстких спаррингов.",
  },
  {
    title: "Взрослые с нуля",
    desc: "Бокс, джиу-джитсу, грэпплинг. Группы по уровню подготовки, экипировку на первое занятие дадим на месте.",
  },
  {
    title: "Девушки и женщины",
    desc: "Бокс, джиу-джитсу и грэпплинг в общем зале; для девушек есть отдельная раздевалка и душевые.",
  },
];

const whoIsConvenient = [
  { title: "Мотовилиха", desc: "Зал в Мотовилихинском районе: ул. Аркадия Гайдара 8б." },
  { title: "Городские Горки", desc: "Городские Горки — тот же район, где находится зал." },
  { title: "Вышка", desc: "Удобно добираться из района Вышка." },
  { title: "Висим", desc: "Удобно добираться из района Висим." },
];

const faq = [
  {
    q: "Где находится зал?",
    a: `${contacts.address}, Мотовилихинский район, Городские Горки. От ТЦ КИТ — около 3 минут пешком. Вход со двора, цокольный этаж.`,
  },
  {
    q: "Есть ли парковка?",
    a: "Да, бесплатная парковка во дворе у входа.",
  },
  {
    q: "Какие секции есть для детей?",
    a: "Джиу-джитсу и грэпплинг с 3 лет (группы 3+, 6–9 и 10–14 лет) и бокс (группы 6–9 и 10–14 лет; малыши с 3 лет — общая подготовка с элементами бокса и борьбы). Расписание — на странице «Расписание».",
  },
  {
    q: "Можно ли прийти на пробное занятие?",
    a: "Да, первое занятие бесплатное. Экипировку на первое занятие выдадим на месте — нужны спортивная одежда, вода и сменная обувь (тапочки или сланцы).",
  },
  {
    q: "Во сколько работает клуб?",
    a: "Пн–Пт 10:00–22:30, Сб 10:00–17:00, воскресенье выходной. Время занятий групп — в расписании.",
  },
  {
    q: "Есть ли успехи у учеников клуба?",
    a: "Да. У клуба 100+ золотых медалей и 300+ наград, ученики — призёры чемпионатов мира и России.",
  },
];

const links = [
  { href: "/kak-dobratsya", label: "Как добраться до зала" },
  { href: "/deti", label: "Единоборства для детей" },
  { href: "/vzroslym", label: "Единоборства для взрослых с нуля" },
  { href: "/boks-dlya-vzroslyh", label: "Бокс для взрослых" },
  { href: "/boks-dlya-detey", label: "Бокс для детей" },
  { href: "/borba-dlya-detej", label: "Борьба для детей с 3 лет" },
  { href: "/schedule", label: "Расписание тренировок" },
  { href: "/ceny", label: "Цены на тренировки" },
  { href: "/blog/sekcii-dlya-detey-motoviliha", label: "Статья: секции для детей в Мотовилихе" },
];

export default function MotovilihaPage() {
  return (
    <>
      <LandingHero
        title="Бокс и секции единоборств в Мотовилихе"
        tagline="Бокс · Джиу-джитсу · Грэпплинг · Городские Горки"
        text={`Зал GS academy — ${contacts.address}, Мотовилихинский район (Городские Горки). 3 минуты пешком от ТЦ КИТ, парковка бесплатно. Группы для детей, взрослых и женщин.`}
        bullets={["3 минуты пешком от ТЦ КИТ", "Парковка бесплатно", "Первое занятие бесплатно"]}
        source="Единоборства в Мотовилихе"
        image="/gym2.jpg"
      />

      <LandingSection
        eyebrow="Направления"
        title="Что есть в зале на"
        accentWord="Мотовилихе"
        lead="Все группы занимаются в одном зале на ул. Аркадия Гайдара 8б. Первое занятие бесплатно — группу подберёт тренер."
      >
        <InfoCards items={directions} />
      </LandingSection>

      <LandingMidCta source="Мотовилиха — CTA середина 1" />

      <LandingSection
        eyebrow="Как добраться"
        title="Адрес и"
        accentWord="дорога"
        tone="navy"
        lead="Мотовилихинский район, Городские Горки. Вход со двора, цокольный этаж."
      >
        <div className="max-w-4xl mx-auto bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6 space-y-3 text-sm">
          <p className="flex items-start gap-3 text-gray-300">
            <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
            <span>{contacts.address}, Мотовилихинский район, Городские Горки</span>
          </p>
          <p className="flex items-start gap-3 text-gray-300">
            <Footprints size={18} className="text-blue-500 shrink-0 mt-0.5" />
            <span>3 минуты пешком от ТЦ КИТ</span>
          </p>
          <p className="flex items-start gap-3 text-gray-300">
            <Car size={18} className="text-blue-500 shrink-0 mt-0.5" />
            <span>Бесплатная парковка во дворе у входа</span>
          </p>
          <p className="flex items-start gap-3 text-gray-300">
            <Clock size={18} className="text-blue-500 shrink-0 mt-0.5" />
            <span>Пн–Пт 10:00–22:30 · Сб 10:00–17:00 · Вс выходной</span>
          </p>
          <p className="pt-2">
            <Link href="/kak-dobratsya" className="text-blue-400 font-semibold hover:underline">
              Карта и маршрут — на странице «Как добраться» →
            </Link>
          </p>
        </div>
      </LandingSection>

      <LandingSection eyebrow="Для кого удобно" title="Кому удобно" accentWord="добираться">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {whoIsConvenient.map((w, i) => (
            <Reveal key={w.title} delay={i * 80} className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6">
              <h3 className="text-white font-bold mb-2">{w.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{w.desc}</p>
            </Reveal>
          ))}
        </div>
      </LandingSection>

      <LandingMidCta source="Мотовилиха — CTA середина 2" title="Выбрали направление? Запишем на пробное" text="Первое занятие бесплатно, экипировку дадим на месте." />

      <AthletesBlock items={ATHLETES_WORLD_RUSSIA} lead="У клуба 100+ золотых медалей и 300+ наград. Примеры результатов спортсменов GS academy на чемпионатах мира и России." />

      <LandingSection eyebrow="Вопросы" title="Частые вопросы про зал на" accentWord="Мотовилихе">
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
      <FinalCta source="Единоборства в Мотовилихе, оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Единоборства в Мотовилихе" path="/edinoborstva-motoviliha" />
    </>
  );
}
