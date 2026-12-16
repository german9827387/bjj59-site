import type { Metadata } from "next";
import { Check, User, Users } from "lucide-react";
import { LandingHero, LandingSection, LandingLinks, LandingCtaButton } from "@/components/LandingPage";
import PlanRow from "@/components/PersonalPlanRow";
import Reveal from "@/components/Reveal";
import FinalCta from "@/components/FinalCta";
import { personalFormats, personalReasons, personalPriceLine, formatPrice } from "@/lib/personal";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

const URL = "https://www.bjj59.ru/personalnye-trenirovki";
const price = personalPriceLine();
const TITLE = "Персональные тренировки в Перми: бокс, БЖЖ, борьба | GS academy";
const DESCRIPTION = `Персональные тренировки по боксу, джиу-джитсу и грэпплингу в Перми: один на один или вдвоём. От ${formatPrice(price.solo)} ₽ за занятие. ул. Аркадия Гайдара 8б.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "персональные тренировки Пермь",
    "персональные тренировки бокс Пермь",
    "персональные тренировки БЖЖ Пермь",
    "персональные тренировки грэпплинг Пермь",
    "индивидуальные тренировки единоборства Пермь",
    "тренер по боксу Пермь индивидуально",
    "GS academy персональные",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/boxing.jpg", alt: "Персональные тренировки в Перми — GS academy" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/boxing.jpg"] },
};

const SOURCE = "Персональные (посадочная)";

export default function PersonalPage() {
  return (
    <>
      <LandingHero
        title="Персональные тренировки по боксу, БЖЖ и грэпплингу"
        tagline="Один на один или вдвоём"
        text="По любому направлению — джиу-джитсу, грэпплинг, бокс. Тренер работает с вашей задачей, а не со средним уровнем группы."
        bullets={[
          `От ${formatPrice(price.solo)} ₽ за занятие один на один`,
          ...(price.pair > 0 ? [`Вдвоём — от ${formatPrice(price.pair)} ₽ с человека`] : []),
          "Удобное время подберём при записи",
        ]}
        source={SOURCE}
        ctaLabel="Записаться на персональную →"
        image="/boxing.jpg"
      />

      <LandingSection eyebrow="Зачем" title="Когда нужна" accentWord="персональная тренировка">
        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4 max-w-3xl mx-auto">
          {personalReasons.map((r) => (
            <li key={r} className="flex items-start gap-3 text-gray-300 text-sm">
              <Check size={16} className="text-blue-400 shrink-0 mt-0.5" />
              {r}
            </li>
          ))}
        </ul>
      </LandingSection>

      <LandingSection
        eyebrow="Форматы и цены"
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
        <div className="text-center mt-10">
          <LandingCtaButton source={SOURCE}>Записаться на персональную</LandingCtaButton>
          <p className="text-gray-500 text-xs mt-4">Тренеры работают по всем направлениям — удобное время подберём при записи.</p>
        </div>
      </LandingSection>

      <LandingLinks current="/personalnye-trenirovki" />
      <FinalCta source="Персональные (посадочная), оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Персональные тренировки" path="/personalnye-trenirovki" />
    </>
  );
}
