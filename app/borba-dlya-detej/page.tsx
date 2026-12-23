import type { Metadata } from "next";
import Link from "next/link";
import { LandingHero, LandingSection, InfoCards, LandingFaq, LandingMidCta } from "@/components/LandingPage";
import { KidsGroups, LandingSchedule } from "@/components/LandingSchedule";
import Pricing from "@/components/Pricing";
import FinalCta from "@/components/FinalCta";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

const URL = "https://www.bjj59.ru/borba-dlya-detej";
const TITLE = "Борьба для детей в Перми — секция от 3 лет, Мотовилиха | GS academy";
const DESCRIPTION =
  "Секция борьбы для детей в Перми: джиу-джитсу и грэпплинг без ударов — броски, захваты, контроль. Группы 3+, 6–9 и 10–14 лет, расписание, цены. Первое занятие бесплатно. Мотовилиха, ул. Аркадия Гайдара 8б.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "борьба для детей Пермь",
    "секция борьбы для детей Пермь",
    "борьба Мотовилиха",
    "детская борьба Пермь",
    "борьба для ребёнка Пермь",
    "джиу-джитсу для детей Пермь",
    "грэпплинг для детей Пермь",
    "GS academy борьба",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/grappling.jpg", alt: "Борьба для детей в Перми — GS academy" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/grappling.jpg"] },
};

// Факты — из app/deti/page.tsx (группы, возраст, длительность, справка, цены семейного
// абонемента) и app/grappling/page.tsx (определение борьбы без ударов).
const whatIs = [
  {
    title: "Броски и захваты",
    desc: "Ребёнок учится выводить партнёра из равновесия и бросать его, а сам — безопасно падать и вставать.",
  },
  {
    title: "Контроль и удержания",
    desc: "На ковре борьба превращается в «шахматы телом»: важны техника и сообразительность, а не только сила.",
  },
  {
    title: "Без ударов",
    desc: "Борьба в клубе — это джиу-джитсу и грэпплинг: удары руками и ногами не используются. Занятия идут на мягком покрытии.",
  },
];

const faq = [
  {
    q: "Что у вас называется борьбой?",
    a: "В GS academy борьба для детей — это бразильское джиу-джитсу и грэпплинг: захваты, броски, контроль и удержания без ударов. В расписании занятия подписаны по направлениям.",
  },
  {
    q: "Со скольки лет берёте детей на борьбу?",
    a: "С 3 лет. Есть группы 3+, 6–9 и 10–14 лет: дети занимаются с ровесниками, в комфортном темпе.",
  },
  {
    q: "Мой ребёнок маленький (3–5 лет) — не рано ли?",
    a: "Нет. У малышей занятия проходят в игровой форме: гимнастика, координация, базовые движения. Никакого контактного спарринга — только развитие и удовольствие.",
  },
  {
    q: "Это безопасно?",
    a: "Травмы случаются в любом спорте, но у нас — минимально. Начинающие не участвуют в жёстких спаррингах, акцент на технике, а не на силе. Занятия идут на мягком покрытии, тренер рядом на каждом занятии.",
  },
  {
    q: "Выступают ли ученики на соревнованиях?",
    a: "Да, ученики клуба выступают на региональных, всероссийских и мировых турнирах. Всего у клуба 100+ золотых медалей и 300+ наград.",
  },
  {
    q: "Нужна ли физподготовка?",
    a: "Нет. Берём с нуля, подстраиваемся под уровень каждого ребёнка.",
  },
  {
    q: "Что взять на первое занятие?",
    a: "Спортивную одежду, воду и сменную обувь — тапочки или сланцы, чтобы дойти от гардероба до раздевалки и зала. Если есть своя экипировка — кимоно — возьмите; если нет, на первом занятии всё выдадим.",
  },
  {
    q: "Сколько длится занятие?",
    a: "Для детей 3–5 лет — 1 час, для детей от 6 лет — 1,5 часа.",
  },
  {
    q: "Нужна ли справка от врача?",
    a: "Да, справка от врача для детей нужна обязательно. Но не сразу: её можно принести через некоторое время, когда ребёнок втянется и начнёт ходить регулярно.",
  },
  {
    q: "Сколько стоит и есть ли пробное занятие?",
    a: "Первое занятие бесплатное. Цены на абонементы — на странице «Цены» и ниже на этой странице. Семейный абонемент: первый член семьи — 6 500 ₽, второй и следующие — 5 500 ₽.",
  },
];

const links = [
  { href: "/deti", label: "Единоборства для детей — все группы" },
  { href: "/bjj", label: "Бразильское джиу-джитсу" },
  { href: "/grappling", label: "Грэпплинг и борьба" },
  { href: "/schedule", label: "Расписание тренировок" },
  { href: "/ceny", label: "Цены на тренировки" },
  { href: "/blog/boks-ili-borba-dlya-rebenka", label: "Статья: бокс или борьба — что выбрать ребёнку" },
];

export default function KidsWrestlingPage() {
  return (
    <>
      <LandingHero
        title="Борьба для детей"
        tagline="Джиу-джитсу · Грэпплинг · Без ударов — с 3 лет"
        text="Секция борьбы для детей на Мотовилихе: броски, захваты, контроль и удержания. Группы по возрасту: 3+, 6–9 и 10–14 лет, мягкое покрытие на каждом занятии."
        bullets={["Первое занятие бесплатно", "Кимоно на первое занятие дадим на месте", "Группа подбирается по возрасту и уровню"]}
        source="Борьба для детей"
        ctaLabel="Записать ребёнка на бесплатное занятие →"
        image="/grappling.jpg"
      />
      <LandingSection
        eyebrow="Что такое борьба в клубе"
        title="Борьба для детей:"
        accentWord="джиу-джитсу и грэпплинг"
        lead="В GS academy борьба — это бразильское джиу-джитсу и грэпплинг. Ребёнок учится бросать, контролировать и удерживать партнёра без ударов."
      >
        <InfoCards items={whatIs} />
      </LandingSection>
      <KidsGroups />
      <LandingMidCta source="Борьба для детей — CTA середина 1" title="Записать ребёнка на бесплатное занятие" text="Подберём группу по возрасту и удобное время." />
      <LandingSchedule
        audience="kids"
        eyebrow="Расписание"
        title="Расписание детских"
        accentWord="групп"
        lead="Занятия идут на ул. Аркадия Гайдара 8б, в Мотовилихинском районе (Городские Горки)."
      />
      <LandingMidCta source="Борьба для детей — CTA середина 2" title="Выбрали время? Запишем на пробное" text="Первое занятие бесплатно, экипировку дадим на месте." />
      <Pricing taxBadge="home" />
      <LandingSection eyebrow="Вопросы родителей" title="Частые вопросы про" accentWord="детскую борьбу">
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
      <FinalCta source="Борьба для детей, оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Борьба для детей" path="/borba-dlya-detej" />
    </>
  );
}
