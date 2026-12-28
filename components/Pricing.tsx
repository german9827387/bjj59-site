"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, Gift } from "lucide-react";
import pricingJson from "@/data/pricing.json";
import Reveal from "./Reveal";
import LeadModal from "./LeadModal";
import PersonalModal from "./PersonalModal";
import { personalPriceLine, formatPrice } from "@/lib/personal";
import { TAX_PLANS, calcDeduction, refundFromPrice } from "@/lib/tax-deduction";

// Значок есть и у семейного абонемента, хотя в калькулятор он не входит (две цены).
const taxPlanIds = new Set([...TAX_PLANS.map((p) => p.id), "family"]);

// Строка под карточками на главной: тариф «месяц», 12 мес., 1 человек — из тех же данных и той же функции, что калькулятор.
const monthlyPlan = pricingJson.find((p) => p.id === "monthly");
const monthlyTax = TAX_PLANS.find((p) => p.id === "monthly");
const monthlyAfterTax = monthlyTax
  ? calcDeduction({ pricePerMonth: monthlyTax.pricePerMonth, months: 12, people: 1, otherDeductions: 0 }).perMonthPerPerson
  : 0;

// У семейного две цены, в карточке крупно — первого члена семьи, с неё и считаем.
const taxBadgeText = (plan: { id: string; price: string }) =>
  `Налоговый вычет ${formatPrice(refundFromPrice(plan.price))} ₽${plan.id === "family" ? " за первого" : ""}`;

const plans = pricingJson;
const personalPrice = personalPriceLine();

type PricingProps = {
  /** Полоска под блоком цен: сертификат (по умолчанию) или персональные тренировки */
  strip?: "gift" | "personal";
  /**
   * Значок «Налоговый вычет N ₽» на карточках абонементов. true — ведёт к калькулятору
   * на странице (/ceny). "home" — калькулятора на странице нет: значок некликабельный, под
   * карточками строка с расчётом и ссылка на /ceny#vychet-calc.
   */
  taxBadge?: boolean | "home";
};

export default function Pricing({ strip = "gift", taxBadge = false }: PricingProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [personalOpen, setPersonalOpen] = useState(false);

  // На главной есть секция #personal — прокручиваем к ней; на страницах направлений её нет — открываем окно.
  const openPersonal = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (document.getElementById("personal")) return;
    e.preventDefault();
    setPersonalOpen(true);
  };
  return (
    <>
    <section id="pricing" className="relative py-20 lg:py-28 bg-[#0d1525] overflow-hidden">
      {/* Фоновые эффекты */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#0d1525] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(59,130,246,0.10),transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_100%,rgba(6,182,212,0.07),transparent)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#0d1525] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Reveal>
            <span className="inline-block text-[#3B82F6] text-xs font-semibold uppercase tracking-widest border border-blue-500/20 bg-blue-500/5 rounded-md px-4 py-1.5 mb-4">
              Инвестиции в себя
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white mt-2">
              Стоимость{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                занятий
              </span>
            </h2>
            <p className="text-gray-400 mt-4">
              Первое занятие — бесплатно. Приходите и убедитесь сами!
            </p>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.title}
              delay={i * 80}
              className={`relative rounded-2xl flex flex-col overflow-hidden ${
                plan.highlight
                  ? "bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500 shadow-[0_0_40px_rgba(59,130,246,0.35)] ring-1 ring-blue-400/40"
                  : "bg-white/[0.03] border border-white/[0.08] hover:border-blue-500/30 hover:bg-white/[0.05] transition-all duration-300"
              }`}
            >
              {/* Верхняя полоска для не-highlight карточек */}
              {!plan.highlight && (
                <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
              )}

              <div className="p-3 sm:p-6 flex flex-col flex-1">
                {/* Badge */}
                <span
                  className={`self-start text-xs font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-md mb-2 sm:mb-4 tracking-wider ${plan.highlight ? "bg-white/20 text-white" : "bg-blue-500/10 text-blue-400 border border-blue-500/20"}`}
                >
                  {plan.label}
                </span>

                <h3 className={`font-bold text-xs sm:text-lg mb-2 sm:mb-3 leading-tight ${plan.highlight ? "text-white" : "text-white"}`}>
                  {plan.title}
                </h3>

                <div className="flex items-baseline gap-1 mb-3 sm:mb-5">
                  <span
                    className={`text-2xl sm:text-4xl font-black ${plan.highlight ? "text-white" : "bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text"}`}
                  >
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? "text-white/70" : "text-gray-500"}`}>
                    {plan.unit}
                  </span>
                </div>

                {taxBadge && taxPlanIds.has(plan.id) &&
                  (taxBadge === "home" ? (
                    <span className={`self-start -mt-1 sm:-mt-2 mb-3 sm:mb-4 text-[11px] sm:text-xs font-semibold px-2 py-1 rounded-md leading-tight ${plan.highlight ? "bg-white/15 text-white" : "bg-emerald-500/10 text-emerald-300 border border-emerald-500/25"}`}>
                      {taxBadgeText(plan)}
                    </span>
                  ) : (
                    <a
                      href="#vychet-calc"
                      className={`self-start -mt-1 sm:-mt-2 mb-3 sm:mb-4 text-[11px] sm:text-xs font-semibold px-2 py-1 rounded-md leading-tight transition-colors ${plan.highlight ? "bg-white/15 text-white hover:bg-white/25" : "bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 hover:bg-emerald-500/20"}`}
                    >
                      {taxBadgeText(plan)}
                    </a>
                  ))}

                {/* Разделитель */}
                <div className={`h-px mb-5 ${plan.highlight ? "bg-white/20" : "bg-white/[0.06]"}`} />

                <ul className="space-y-1 sm:space-y-2.5 mb-3 sm:mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check
                        size={14}
                        className={`shrink-0 mt-0.5 ${plan.highlight ? "text-white" : "text-blue-400"}`}
                      />
                      <span className={`text-xs sm:text-sm leading-snug ${plan.highlight ? "text-white/85" : "text-gray-400"}`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setModalOpen(true)}
                  className={`mt-auto text-center font-bold py-2 sm:py-3 px-3 sm:px-6 rounded-xl text-xs sm:text-sm transition-all duration-200 ${plan.highlight ? "bg-white text-blue-600 hover:bg-blue-50 shadow-md" : "border border-blue-500/40 text-blue-400 hover:bg-blue-500/10 hover:border-blue-400/60"}`}
                >
                  {plan.cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        {taxBadge === "home" && monthlyPlan && (
          <div className="mt-5 sm:mt-6 text-center">
            <p className="text-gray-300 text-sm sm:text-base">
              {monthlyPlan.title} {monthlyPlan.price} ₽ → с налоговым вычетом фактически{" "}
              <span className="text-emerald-300 font-bold">{formatPrice(monthlyAfterTax)} ₽ в месяц</span>
            </p>
            <Link href="/ceny#vychet-calc" className="inline-block mt-2 text-xs text-gray-400 hover:text-blue-300 underline underline-offset-4 transition-colors">
              Посчитать для своей семьи →
            </Link>
          </div>
        )}

        {taxBadge && (
          <p className="mt-3 text-center text-gray-500 text-xs">
            Это 13% от абонемента, их возвращает налоговая тому, кто платит НДФЛ.{" "}
            <Link href="/nalogovyj-vychet" className="underline underline-offset-4 hover:text-blue-300 transition-colors">
              Как оформить →
            </Link>
          </p>
        )}

        {/* Полоска под блоком цен: персональные (страницы направлений) или сертификат (главная); не карточкой — сломала бы сетку 4+4 */}
        {strip === "personal" ? (
        <Reveal delay={220}>
          <a
            href="#personal"
            onClick={openPersonal}
            className="group mt-4 sm:mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-blue-500/25 bg-gradient-to-r from-blue-500/[0.08] to-cyan-500/[0.04] px-5 sm:px-7 py-5 hover:border-blue-400/50 transition-colors"
          >
            <div className="text-center sm:text-left">
              <div className="text-white font-black text-base sm:text-lg">
                Нужен результат быстрее?
              </div>
              <div className="text-gray-400 text-sm mt-1">
                Персональные тренировки — от {formatPrice(personalPrice.solo)} ₽ за занятие
                {personalPrice.pair > 0 && <> · вдвоём — от {formatPrice(personalPrice.pair)} ₽ с человека</>}
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center gap-2 text-blue-400 font-bold text-sm border border-blue-500/40 rounded-md px-5 py-2.5 group-hover:bg-blue-500/10 transition-colors">
              Подробнее
              <ArrowRight size={16} />
            </span>
          </a>
        </Reveal>
        ) : (
        <Reveal delay={220}>
          <Link
            href="/gift"
            className="group relative overflow-hidden mt-4 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0a1220] px-5 sm:px-7 py-5 hover:border-amber-400/40 transition-colors"
          >
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_50%_120%_at_0%_0%,rgba(251,191,36,0.12),transparent)]" />
            <div className="relative flex items-center gap-4 min-w-0">
              <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-400/10 border border-amber-400/30 flex items-center justify-center">
                <Gift className="text-amber-400 w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
              </div>
              <div className="text-left min-w-0">
                <div className="text-white font-black text-base sm:text-lg">
                  Ищете подарок?
                </div>
                <div className="text-gray-400 text-sm mt-1">
                  Подарочный сертификат на тренировки — для детей и взрослых
                </div>
              </div>
            </div>
            <span className="relative shrink-0 inline-flex items-center justify-center gap-2 text-amber-400 font-bold text-sm border border-amber-400/40 rounded-md px-5 py-2.5 group-hover:bg-amber-400/10 transition-colors">
              Подробнее
              <ArrowRight size={16} />
            </span>
          </Link>
        </Reveal>
        )}
      </div>
    </section>
    <LeadModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    {strip === "personal" && (
      <PersonalModal isOpen={personalOpen} onClose={() => setPersonalOpen(false)} />
    )}
    </>
  );
}
