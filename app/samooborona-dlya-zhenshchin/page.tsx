import type { Metadata } from "next";
import Link from "next/link";
import { LandingHero, LandingSection, InfoCards, LandingFaq, LandingMidCta } from "@/components/LandingPage";
import { LandingSchedule } from "@/components/LandingSchedule";
import Pricing from "@/components/Pricing";
import FinalCta from "@/components/FinalCta";
import Reveal from "@/components/Reveal";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";
import pricingJson from "@/data/pricing.json";

const URL = "https://www.bjj59.ru/samooborona-dlya-zhenshchin";
const SOURCE = "Самооборона для женщин";
const TITLE = "Самооборона и женский бокс в Перми — для девушек и женщин | GS academy";
const DESCRIPTION =
  "Самооборона для женщин в Перми через женский бокс и джиу-джитсу: с нуля, в любом возрасте, без гарантий и обещаний — навык растёт с практикой. Первое занятие бесплатно. Мотовилиха, ул. Аркадия Гайдара 8б.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "самооборона для женщин Пермь",
    "самооборона для девушек Пермь",
    "курсы самообороны для женщин Пермь",
    "женский бокс Пермь",
    "джиу-джитсу для женщин Пермь",
    "GS academy для женщин",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/gym4.jpg", alt: "Самооборона для женщин в Перми — GS academy" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/gym4.jpg"] },
};

// Факты — из app/dlya-zhenshchin/page.tsx (раздевалка, подруга, возраст 18–50+, формулировки про навык
// без гарантий), data/pricing.json. Отдельной группы «самооборона» в клубе нет: самооборона — через
// бокс, джиу-джитсу и борьбу в общих группах (слова владельца 23.12.2026).
const single = pricingJson.find((p) => p.id === "single");
const monthly = pricingJson.find((p) => p.id === "monthly");

const skills = [
  {
    title: "Дистанция и удар",
    desc: "Бокс учит держать дистанцию, работать руками и ногами, не теряться, когда кто-то рядом.",
  },
  {
    title: "Контроль и выход из захвата",
    desc: "Джиу-джитсу — борьба на ковре: техника и рычаги вместо грубой силы, умение выбраться из захвата.",
  },
  {
    title: "Уверенность",
    desc: "Регулярные тренировки дают привычку к контакту и спокойствие в стрессовой ситуации. Это навык, который развивается с практикой.",
  },
];

const directions = [
  { href: "/boxing", title: "Бокс", desc: "Дистанция, работа рук и ног, скорость и реакция." },
  { href: "/bjj", title: "Джиу-джитсу (BJJ)", desc: "Контроль, борьба на ковре, выход из захватов." },
  { href: "/grappling", title: "Грэпплинг и борьба", desc: "Борьба без ударов: броски, захваты, удержания." },
];

const faq = [
  {
    q: "Есть ли у вас отдельная группа самообороны?",
    a: "Отдельной группы «самооборона» нет. Навыки самообороны даёт бокс и джиу-джитсу: женщины занимаются в общих группах по уровню подготовки, тренер подберёт группу и подстроит нагрузку.",
  },
  {
    q: "Научит ли это самообороне?",
    a: "Бокс и джиу-джитсу дают базовые навыки: держать дистанцию, ударить, не потеряться в контакте, выбраться из захвата. Это навык, а не гарантия: чем регулярнее тренировки, тем лучше он работает.",
  },
  {
    q: "Нужен ли опыт или физическая подготовка?",
    a: "Нет. Физическая форма приходит с тренировками. Тренер подберёт группу под ваш уровень и подскажет облегчённый вариант упражнения, если пока тяжело.",
  },
  {
    q: "Не поздно ли начинать?",
    a: "У нас тренируются люди от 18 до 50+ лет. Вы будете заниматься в группе по своему уровню.",
  },
  {
    q: "Насколько это безопасно?",
    a: "Начинающие не участвуют в жёстких спаррингах: акцент на технике, а не на силе. Перед тренировкой расскажите тренеру о старых травмах и ограничениях — он подберёт упражнения.",
  },
  {
    q: "Что взять на первое занятие?",
    a: "Удобную спортивную одежду, воду и сменную обувь — тапочки или сланцы, чтобы дойти от гардероба до раздевалки и зала. Экипировку на первое занятие даём на месте бесплатно.",
  },
  {
    q: "Есть ли отдельная раздевалка для девушек?",
    a: "Да, для девушек есть отдельная раздевалка и душевые.",
  },
  {
    q: "Можно ли прийти с подругой?",
    a: "Да, на бесплатное пробное занятие можно прийти вместе с подругой.",
  },
  {
    q: "Сколько стоит?",
    a: `Первое занятие — бесплатно. Дальше: разовое занятие — ${single?.price} ${single?.unit}, абонемент на месяц — ${monthly?.price} ${monthly?.unit}. Все тарифы — на странице цен.`,
  },
];

const links = [
  { href: "/dlya-zhenshchin", label: "Единоборства для девушек и женщин" },
  { href: "/boxing", label: "Бокс" },
  { href: "/bjj", label: "Бразильское джиу-джитсу" },
  { href: "/grappling", label: "Грэпплинг и борьба" },
  { href: "/schedule", label: "Расписание тренировок" },
  { href: "/ceny", label: "Цены на тренировки" },
  { href: "/kak-dobratsya", label: "Как добраться" },
];

export default function SelfDefenseWomenPage() {
  return (
    <>
      <LandingHero
        title="Самооборона и женский бокс"
        tagline="Бокс · Джиу-джитсу · Борьба"
        text="Самооборона через единоборства: женский бокс и джиу-джитсу. Можно начать с нуля и в любом возрасте — тренер подберёт группу и подстроит нагрузку."
        bullets={[
          "Первое занятие бесплатно",
          "Экипировку дадим на месте",
          "Тренируются люди от 18 до 50+ лет",
          "Для девушек — отдельная раздевалка и душевые",
        ]}
        source={SOURCE}
        image="/gym4.jpg"
      />

      <LandingSection
        eyebrow="Как это работает"
        title="Самооборона через"
        accentWord="бокс и джиу-джитсу"
        lead="Отдельной группы «самооборона» у нас нет: навык формируют регулярные занятия боксом, джиу-джитсу и борьбой. Гарантий защиты тренировки не дают — это навык, который растёт с практикой."
      >
        <InfoCards items={skills} />
      </LandingSection>

      <LandingSection eyebrow="Направления" title="Что выбрать" accentWord="новичку" tone="navy" lead="Можно попробовать первое занятие бесплатно и решить на месте — тренер поможет с выбором.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {directions.map((d, i) => (
            <Reveal key={d.href} delay={i * 80} className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6 hover:border-blue-500/30 transition-colors">
              <h3 className="text-white font-bold mb-2">{d.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{d.desc}</p>
              <Link href={d.href} className="text-blue-400 text-sm font-semibold hover:underline">
                Подробнее о направлении →
              </Link>
            </Reveal>
          ))}
        </div>
      </LandingSection>

      <LandingMidCta source="Самооборона для женщин — CTA середина 1" text="Подберём группу под ваш уровень — первое занятие бесплатно." />

      <LandingSchedule
        audience="adults"
        eyebrow="Расписание"
        title="Расписание групп для"
        accentWord="взрослых"
        lead="Занятия идут на ул. Аркадия Гайдара 8б, в Мотовилихинском районе (Городские Горки). Группы делятся по уровню подготовки."
      />

      <LandingMidCta source="Самооборона для женщин — CTA середина 2" title="Выбрали время? Запишем на пробное" text="Первое занятие бесплатно, экипировку дадим на месте." />

      <LandingSection eyebrow="Вопросы" title="Частые вопросы про" accentWord="самооборону">
        <LandingFaq items={faq} />
      </LandingSection>

      <Pricing strip="personal" taxBadge="home" />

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
      <FinalCta source="Самооборона для женщин, оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Самооборона для женщин" path="/samooborona-dlya-zhenshchin" />
    </>
  );
}
