import type { Metadata } from "next";
import Link from "next/link";
import { LandingHero, LandingSection, InfoCards, LandingFaq, LandingLinks, LandingCtaButton, LandingMidCta } from "@/components/LandingPage";
import { LandingSchedule } from "@/components/LandingSchedule";
import Pricing from "@/components/Pricing";
import FinalCta from "@/components/FinalCta";
import Reveal from "@/components/Reveal";
import pricingJson from "@/data/pricing.json";
import reviewsJson from "@/data/reviews.json";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

const URL = "https://www.bjj59.ru/dlya-zhenshchin";
const SOURCE = "Для женщин (посадочная)";
const TITLE = "Женский бокс и единоборства для девушек в Перми | GS academy";
const DESCRIPTION =
  "Бокс, джиу-джитсу и грэпплинг для девушек и женщин в Перми: с нуля, в любом возрасте. Первое занятие бесплатно. Мотовилиха, Аркадия Гайдара 8б.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "единоборства для девушек Пермь",
    "единоборства для женщин Пермь",
    "женский бокс Пермь",
    "джиу-джитсу для девушек Пермь",
    "самооборона для женщин Пермь",
    "бокс для девушек Пермь",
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
    images: [{ url: "/gym4.jpg", alt: "Единоборства для девушек и женщин в Перми — GS academy" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/gym4.jpg"] },
};

// Тексты — из материалов сайта (components/ForWhom.tsx, components/FAQ.tsx).
// Фактов о женских группах, тренерах-женщинах и числе занимающихся девушек на
// сайте нет, поэтому здесь их нет: только то, что верно для общего зала.
const benefits = [
  {
    title: "Фигура и форма",
    desc: "Подтянуть мышцы и сжечь лишний жир без скучных тренажёров и беговой дорожки.",
  },
  {
    title: "Уверенность в себе",
    desc: "Единоборствами занимаются для здоровья, формы и уверенности в себе, а не ради турниров. Прогресс заметен уже после первых занятий.",
  },
  {
    title: "Навык самообороны",
    desc: "Бокс учит дистанции, работе рук и ног, джиу-джитсу — контролю в борьбе. Это навык, который развивается с практикой; гарантий защиты тренировки не дают.",
  },
  {
    title: "Перезагрузка за одну тренировку",
    desc: "Устали от дедлайнов и напряжения? На тренировке голова отдыхает: лучше, чем отпуск.",
  },
];

const directions = [
  { href: "/bjj", title: "Джиу-джитсу (BJJ)", desc: "Борьба на ковре: техника, рычаги и контроль вместо грубой силы. Подходит всем возрастам." },
  { href: "/grappling", title: "Грэпплинг", desc: "Борьба без ударов — развивает силу, гибкость и тактическое мышление." },
  { href: "/boxing", title: "Бокс", desc: "Скорость, реакция, координация: отличный способ улучшить форму и дисциплину." },
];

const trial = pricingJson.find((p) => p.id === "trial");
const monthly = pricingJson.find((p) => p.id === "monthly");
const single = pricingJson.find((p) => p.id === "single");

const faq = [
  {
    q: "Нужен ли опыт или физическая подготовка?",
    a: "Нет. Физическая форма приходит с тренировками, а не нужна до них. Тренер подберёт группу под ваш уровень — от абсолютных новичков до продвинутых — и подскажет облегчённый вариант упражнения, если пока тяжело.",
  },
  {
    q: "Не поздно ли начинать?",
    a: "У нас тренируются люди от 18 до 50+ лет. Единоборства — не только для молодых и гибких: вы будете заниматься в группе по своему уровню.",
  },
  {
    q: "Научит ли это самообороне?",
    a: "Бокс и джиу-джитсу дают базовые навыки: держать дистанцию, ударить, не потеряться в контакте, выбраться из захвата. Это навык, а не гарантия: чем регулярнее тренировки, тем лучше он работает.",
  },
  {
    q: "Насколько это безопасно?",
    a: "Начинающие не участвуют в жёстких спаррингах: акцент на технике, а не на силе. Перед тренировкой расскажите тренеру о старых травмах и ограничениях — он подберёт упражнения.",
  },
  {
    q: "Что взять на первое занятие?",
    a: "Удобную спортивную одежду, воду и сменную обувь — тапочки или сланцы, чтобы дойти от гардероба до раздевалки и зала. Экипировку на первое занятие даём на месте бесплатно — покупать заранее ничего не нужно.",
  },
  {
    q: "Можно ли прийти с подругой?",
    a: "Да, на бесплатное пробное занятие можно прийти вместе с подругой.",
  },
  {
    q: "Есть ли отдельная раздевалка для девушек?",
    a: "Да, для девушек есть отдельная раздевалка и душевые.",
  },
  {
    q: "Сколько стоит?",
    a: `Первое занятие — бесплатно. Дальше: разовое занятие — ${single?.price} ${single?.unit}, абонемент на месяц — ${monthly?.price} ${monthly?.unit}. Все тарифы — на странице цен.`,
  },
];

// Отзывы без привязки к полу: показываем имена и тексты как есть, из data/reviews.json.
const REVIEW_IDS = ["liza", "aleksandra", "olga-k"];
const reviews = REVIEW_IDS.map((id) => reviewsJson.find((r) => r.id === id)).filter((r) => r !== undefined);

export default function WomenPage() {
  return (
    <>
      <LandingHero
        title="Единоборства для девушек и женщин"
        tagline="Бокс · Джиу-джитсу · Грэпплинг"
        text="Можно начать с нуля и в любом возрасте. Тренер подберёт группу под ваш уровень и подстроит нагрузку."
        bullets={[
          trial?.features[0] ?? "Первое занятие бесплатно",
          "Экипировку дадим на месте",
          "Тренируются люди от 18 до 50+ лет",
          "Для девушек — отдельная раздевалка и душевые",
        ]}
        source={SOURCE}
        image="/gym4.jpg"
      />

      <LandingSection
        eyebrow="Зачем приходят"
        title="Форма, уверенность и"
        accentWord="навык"
        lead="Единоборства — это нагрузка на всё тело и тренировка характера. Опыт не нужен: большинство наших учеников начинали с нуля."
      >
        <InfoCards items={benefits} />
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

      <LandingMidCta source="Для женщин — CTA середина 1" text="Подберём группу под ваш уровень — первое занятие бесплатно." />

      <LandingSchedule
        audience="adults"
        eyebrow="Расписание"
        title="Расписание групп для"
        accentWord="взрослых"
        lead="Занятия идут на ул. Аркадия Гайдара 8б, в Мотовилихинском районе (Городские Горки). Группы делятся по уровню подготовки."
      />

      <LandingMidCta source="Для женщин — CTA середина 2" title="Выбрали время? Запишем на пробное" text="Первое занятие бесплатно, экипировку дадим на месте." />

      {reviews.length > 0 && (
        <LandingSection eyebrow="Отзывы" title="Что говорят" accentWord="ученики">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {reviews.map((r, i) => (
              <Reveal key={r.id} delay={i * 80} className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6">
                <p className="text-gray-300 text-sm leading-relaxed mb-4">«{r.text}»</p>
                <p className="text-white font-semibold text-sm">{r.name}</p>
                <p className="text-gray-500 text-xs mt-0.5">{r.date}</p>
              </Reveal>
            ))}
          </div>
        </LandingSection>
      )}

      <LandingSection eyebrow="Вопросы" title="Частые вопросы" accentWord="новичков" tone="navy">
        <LandingFaq items={faq} />
        <div className="text-center mt-10">
          <LandingCtaButton source={SOURCE}>Записаться на бесплатное занятие</LandingCtaButton>
        </div>
      </LandingSection>

      <Pricing strip="personal" taxBadge="home" />
      <LandingLinks current="/dlya-zhenshchin" />
      <FinalCta source="Для женщин (посадочная), оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Для женщин" path="/dlya-zhenshchin" />
    </>
  );
}
