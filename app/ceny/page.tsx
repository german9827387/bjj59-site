import type { Metadata } from "next";
import Link from "next/link";
import { Gift, User, Users } from "lucide-react";
import { LandingHero, LandingSection, InfoCards, LandingFaq, LandingLinks, LandingCtaButton } from "@/components/LandingPage";
import Pricing from "@/components/Pricing";
import TaxDeductionCalc from "@/components/TaxDeductionCalc";
import PlanRow from "@/components/PersonalPlanRow";
import Reveal from "@/components/Reveal";
import FinalCta from "@/components/FinalCta";
import pricingJson from "@/data/pricing.json";
import giftJson from "@/data/gift.json";
import { personalFormats, personalPriceLine, formatPrice } from "@/lib/personal";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

/**
 * /ceny — сводная страница цен. Цифр в коде нет: абонементы читаются из
 * data/pricing.json (их же рисует Pricing на главной), персональные — из
 * data/personal.json через lib/personal.ts, сертификаты — из data/gift.json.
 * Поменяли данные — страница, описание и FAQ пересчитались сами.
 */

const URL = "https://www.bjj59.ru/ceny";
const SOURCE = "Цены (посадочная)";

const plans = pricingJson;
const planById = (id: string) => plans.find((p) => p.id === id);
const priceOf = (id: string) => {
  const p = planById(id);
  return p ? `${p.price} ${p.unit}` : "";
};
const personal = personalPriceLine();

const TITLE = "Цены на тренировки в Перми | GS academy";
const DESCRIPTION = `Цены на бокс, джиу-джитсу и грэпплинг в Перми: первое занятие бесплатно, абонемент на месяц ${priceOf("monthly")}, персональные от ${formatPrice(personal.solo)} ₽. Аркадия Гайдара 8б.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "цены на тренировки Пермь",
    "стоимость абонемента единоборства Пермь",
    "абонемент бокс Пермь цена",
    "абонемент джиу-джитсу Пермь цена",
    "сколько стоит грэпплинг Пермь",
    "GS academy цены",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/gym2.jpg", alt: "Цены на тренировки в GS academy, Пермь" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/gym2.jpg"] },
};

// Заморозки: строки «Заморозка …» берутся из features тарифов, формулировка та же, что в карточках цен.
const freezeLines = plans.flatMap((p) =>
  p.features.filter((f) => /^Заморозка/.test(f)).map((f) => ({ title: p.title, text: f })),
);

const included = [
  {
    title: "Первое занятие бесплатно",
    desc: (planById("trial")?.features ?? []).slice(1).join(". ") + ".",
  },
  {
    title: "Группа на выбор",
    desc: "В абонементах — одна группа на выбор, тренер подскажет подходящую. Хотите заниматься в двух группах сразу — для этого есть отдельный тариф.",
  },
  {
    title: "Заморозка абонемента",
    desc: "Если нужна пауза, абонемент можно заморозить — сроки зависят от тарифа, они указаны ниже.",
  },
];

const faq = [
  {
    q: "Сколько стоит первое занятие?",
    a: `Бесплатно. ${(planById("trial")?.features ?? []).slice(1).join(". ")}.`,
  },
  {
    q: "Сколько стоит разовое занятие и абонемент?",
    a: `Разовое занятие — ${priceOf("single")}. Абонемент на 8 занятий — ${priceOf("eight")}, на месяц — ${priceOf("monthly")}, на 3 месяца — ${priceOf("quarterly")}, на полгода — ${priceOf("halfyear")}. Две группы сразу — ${priceOf("two-groups")}.`,
  },
  {
    q: "Можно ли заморозить абонемент?",
    a: freezeLines.map((l) => `${l.title}: ${l.text.replace(/^Заморозка/, "заморозка")}`).join(". ") + ".",
  },
  {
    q: "Есть ли скидка для семьи?",
    a: `Да, семейный абонемент: ${(planById("family")?.features ?? []).slice(0, 3).join("; ")}.`,
  },
  {
    q: "Сколько стоят персональные тренировки?",
    a: `От ${formatPrice(personal.solo)} ₽ за занятие один на один${personal.pair > 0 ? `, вдвоём — от ${formatPrice(personal.pair)} ₽ с человека` : ""}. Блок занятий выгоднее разового: чем больше занятий в блоке, тем ниже цена каждого.`,
  },
  {
    q: "Можно ли подарить тренировки?",
    a: `Да, есть подарочный сертификат. Он действует ${giftJson.validMonths} мес., подробности и номиналы — на странице сертификата.`,
  },
  {
    q: "Как можно оплатить?",
    a: "Картой, наличными или переводом по QR-коду.",
  },
  {
    q: "Можно ли вернуть деньги за абонемент?",
    a: "Возврат возможен, подробности у администратора.",
  },
  {
    q: "Нужно ли покупать экипировку?",
    a: "Экипировку на первое занятие даём на месте бесплатно — приходите в спортивной одежде, с водой и сменной обувью (тапочки или сланцы — чтобы дойти от гардероба до раздевалки и зала).",
  },
];

export default function PricesPage() {
  return (
    <>
      <LandingHero
        title="Цены на тренировки"
        tagline="Бокс · Джиу-джитсу · Грэпплинг — абонементы и персональные"
        text="Все цены в одном месте: разовое занятие, абонементы, персональные тренировки и подарочный сертификат. Начать можно с бесплатного занятия."
        bullets={[
          "Первое занятие бесплатно",
          `Абонемент на месяц — ${priceOf("monthly")}`,
          `Персональные — от ${formatPrice(personal.solo)} ₽ за занятие`,
        ]}
        source={SOURCE}
        image="/gym2.jpg"
      />

      <LandingSection eyebrow="Что входит" title="Как устроена" accentWord="оплата" lead="Сначала бесплатное занятие, потом — разовое занятие или абонемент на удобный срок.">
        <InfoCards items={included} />
      </LandingSection>

      {/* Те же карточки тарифов, что на главной: данные одни — data/pricing.json. */}
      <Pricing strip="personal" taxBadge />

      <LandingSection
        eyebrow="Налоговый вычет"
        title="Вернёте 13% стоимости"
        accentWord="тренировок"
        lead="Академия в перечне Минспорта на 2027 год: часть оплаты за занятия можно вернуть через налоговый вычет. Посчитайте для себя."
      >
        <TaxDeductionCalc />
      </LandingSection>

      <LandingSection
        eyebrow="Заморозки"
        title="Можно взять паузу —"
        accentWord="абонемент не сгорит"
        lead="Условия заморозки по тарифам (из карточек цен выше)."
      >
        <ul className="max-w-3xl mx-auto space-y-3">
          {freezeLines.map((l) => (
            <li key={l.title} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl px-5 py-4">
              <span className="text-white font-semibold text-sm">{l.title}</span>
              <span className="text-gray-400 text-sm">{l.text}</span>
            </li>
          ))}
        </ul>
      </LandingSection>

      <LandingSection
        eyebrow="Персональные"
        title="Один на один или"
        accentWord="вдвоём"
        lead="Блок занятий выгоднее разового: чем больше занятий в блоке, тем ниже цена каждого."
        tone="navy"
        id="personal"
      >
        <div className="grid md:grid-cols-2 gap-5 lg:gap-8 max-w-6xl mx-auto">
          {personalFormats.map((format, i) => (
            <Reveal key={format.id} delay={i * 140} className="h-full">
              <div className="relative h-full flex flex-col rounded-3xl bg-white/[0.02] border border-white/[0.08] p-5 sm:p-7">
                <div className="flex items-center gap-3 mb-1">
                  <span className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
                    {format.people > 1 ? <Users size={17} className="text-blue-400" /> : <User size={17} className="text-blue-400" />}
                  </span>
                  <h3 className="text-white font-black text-lg sm:text-xl">{format.title}</h3>
                </div>
                <p className="text-gray-500 text-sm mb-6 leading-snug">{format.subtitle}</p>
                <div className="space-y-3 flex-1">
                  {format.plans.map((plan) => (
                    <PlanRow key={plan.id} plan={plan} format={format} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="text-center text-gray-500 text-xs mt-6">
          Подробнее о персональных —{" "}
          <Link href="/personalnye-trenirovki" className="text-blue-400 hover:underline">на отдельной странице</Link>.
        </p>
      </LandingSection>

      <LandingSection
        eyebrow="Подарок"
        title="Подарочный"
        accentWord="сертификат"
        lead={`Для детей и взрослых. Действует ${giftJson.validMonths} мес.`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {giftJson.options.map((o) => (
            <div key={o.id} className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-5">
              <Gift size={18} className="text-amber-400 mb-3" aria-hidden="true" />
              <h3 className="text-white font-bold text-sm mb-1">{o.title}</h3>
              <p className="text-gray-400 text-xs leading-relaxed mb-3">{o.desc}</p>
              <p className="text-white font-black text-lg">{o.price === null ? "Любая сумма" : `${formatPrice(o.price)} ₽`}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/gift"
            className="inline-block border border-amber-400/40 text-amber-400 font-bold py-3 px-8 rounded-md text-sm hover:bg-amber-400/10 transition-colors"
          >
            Оформить сертификат
          </Link>
        </div>
      </LandingSection>

      <LandingSection eyebrow="Вопросы" title="Частые вопросы про" accentWord="оплату" tone="navy">
        <LandingFaq items={faq} />
        <div className="text-center mt-10">
          <LandingCtaButton source={SOURCE}>Записаться на бесплатное занятие</LandingCtaButton>
        </div>
      </LandingSection>

      <LandingLinks current="/ceny" />
      <FinalCta source="Цены (посадочная), оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Цены" path="/ceny" />
    </>
  );
}
