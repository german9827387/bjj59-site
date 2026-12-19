import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { LandingHero, LandingSection, InfoCards, LandingFaq, LandingLinks, LandingCtaButton } from "@/components/LandingPage";
import TaxDeductionCalc from "@/components/TaxDeductionCalc";
import FinalCta from "@/components/FinalCta";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";
import { formatPrice } from "@/lib/personal";
import { TAX_LIMIT, TAX_MAX_REFUND } from "@/lib/tax-deduction";

const URL = "https://www.bjj59.ru/nalogovyj-vychet";
const SOURCE = "Налоговый вычет (посадочная)";
const TITLE = "Налоговый вычет за спорт в Перми — GS academy";
const DESCRIPTION =
  "Тренировки дешевле на 13%: академия в перечне Минспорта на 2027 год. Кто может получить налоговый вычет за бокс, джиу-джитсу и грэпплинг, как оформить и сколько вернут — с калькулятором. Пермь, Аркадия Гайдара 8б.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "налоговый вычет за спорт Пермь",
    "налоговый вычет за фитнес и секции",
    "вычет за спорт ребёнка",
    "вычет за тренировки 13%",
    "налоговый вычет за единоборства",
    "GS academy вычет",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/gym2.jpg", alt: "Налоговый вычет за тренировки в GS academy, Пермь" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/gym2.jpg"] },
};

const limit = formatPrice(TAX_LIMIT);
const maxRefund = formatPrice(TAX_MAX_REFUND);

const canGet = [
  "За себя — если у вас есть доход, с которого удерживается НДФЛ 13%.",
  "За ребёнка до 18 лет — вычет оформляет родитель, который платит за занятия.",
  "За студента-очника до 24 лет — нужна справка об очном обучении.",
  "За родителя-пенсионера — вычет оформляет тот, кто платит за его занятия.",
];

const cannotGet = [
  "Нет дохода, с которого удерживается НДФЛ 13%: неработающие.",
  "Самозанятые на НПД — налога на доходы физических лиц с них не удерживают.",
  "ИП на спецрежимах — со своих доходов от бизнеса вычет получить нельзя.",
  "За ребёнка вычет может оформить работающий официально родитель — даже если второй родитель не работает.",
];

const steps = [
  { title: "Оплачиваете тренировки", desc: "Оплата абонемента в академии — картой, наличными или переводом. Сохраняйте подтверждение оплаты." },
  { title: "Берёте справку об оплате", desc: "Справку об оплате физкультурно-оздоровительных услуг выдаёт администратор академии. Обратитесь к нему после оплаты." },
  { title: "Оформляете вычет", desc: "Через работодателя, декларацией 3-НДФЛ или в личном кабинете налогоплательщика на сайте ФНС." },
];

const faq = [
  {
    q: "Кто может вернуть 13% за тренировки?",
    a: "Тот, кто платит НДФЛ 13% и сам оплачивает занятия: за себя, за ребёнка до 18 лет, за студента-очника до 24 лет или за родителя-пенсионера.",
  },
  {
    q: "Сколько можно вернуть?",
    a: `Лимит — ${limit} ₽ в год на все социальные вычеты вместе (лечение, обучение, спорт), максимум к возврату ${maxRefund} ₽ при ставке НДФЛ 13%.`,
  },
  {
    q: "С какого времени действует вычет?",
    a: "Вычет действует за оплаты с 1 января 2027 года. Оплаты до этой даты в вычет не попадают.",
  },
  {
    q: "Какой документ нужен от академии?",
    a: "Справка об оплате физкультурно-оздоровительных услуг. Её выдаёт администратор академии.",
  },
  {
    q: "Можно ли получить вычет, если я самозанятый или ИП?",
    a: "Самозанятые на НПД и ИП на спецрежимах со своих доходов вычет получить не могут: с них не удерживается НДФЛ 13%. За ребёнка вычет может оформить работающий официально родитель.",
  },
  {
    q: "Как оформить вычет?",
    a: "Через работодателя, декларацией 3-НДФЛ или в личном кабинете налогоплательщика на сайте ФНС. Для студента-очника дополнительно нужна справка об очном обучении.",
  },
];

export default function TaxDeductionPage() {
  return (
    <>
      <LandingHero
        title="Тренировки дешевле на 13%"
        tagline="Академия в перечне Минспорта на 2027 год"
        text="Налоговый вычет за физкультурно-оздоровительные услуги: часть оплаты за бокс, джиу-джитсу и грэпплинг возвращается налогом. Посчитайте, сколько вернётся именно вам."
        bullets={[
          "Вычет за себя, ребёнка до 18 лет, студента-очника до 24 лет и родителя-пенсионера",
          "Справку об оплате выдаёт администратор академии",
          "Первое занятие бесплатно",
        ]}
        source={SOURCE}
        image="/gym2.jpg"
      />

      <LandingSection
        eyebrow="Калькулятор"
        title="Сколько вернётся"
        accentWord="именно вам"
        lead="Выберите абонемент, срок и число занимающихся — расчёт пересчитается сразу."
        tone="navy"
      >
        <TaxDeductionCalc showPageLink={false} />
      </LandingSection>

      <LandingSection eyebrow="Условия" title="Кто может получить" accentWord="вычет">
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-6">
            <h3 className="text-white font-bold text-lg mb-4">Кто может</h3>
            <ul className="space-y-3">
              {canGet.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-gray-300 text-sm leading-relaxed">
                  <Check size={16} className="text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
            <h3 className="text-white font-bold text-lg mb-4">Кто не может</h3>
            <ul className="space-y-3">
              {cannotGet.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-gray-300 text-sm leading-relaxed">
                  <X size={16} className="text-gray-500 shrink-0 mt-0.5" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </LandingSection>

      <LandingSection id="kak-poluchit" eyebrow="Как получить" title="Три шага к" accentWord="возврату" tone="navy">
        <InfoCards items={steps} />
        <div className="max-w-3xl mx-auto mt-10 rounded-2xl border border-amber-400/25 bg-amber-400/[0.05] p-5 sm:p-6">
          <h3 className="text-white font-bold mb-3">Важно знать</h3>
          <ul className="space-y-2 text-gray-300 text-sm leading-relaxed list-disc pl-5">
            <li>Вычет действует за оплаты с 1 января 2027 года.</li>
            <li>
              Лимит — {limit} ₽ в год на все социальные вычеты вместе, максимум к возврату {maxRefund} ₽ (при ставке НДФЛ 13%).
            </li>
            <li>Справку об оплате выдаёт администратор академии.</li>
          </ul>
        </div>
      </LandingSection>

      <LandingSection eyebrow="Вопросы" title="Частые вопросы про" accentWord="вычет">
        <LandingFaq items={faq} />
        <div className="text-center mt-10">
          <LandingCtaButton source={SOURCE}>Записаться на бесплатное занятие</LandingCtaButton>
        </div>
      </LandingSection>

      <LandingLinks current="/nalogovyj-vychet" />
      <FinalCta source="Налоговый вычет (посадочная), оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Налоговый вычет" path="/nalogovyj-vychet" />
    </>
  );
}
