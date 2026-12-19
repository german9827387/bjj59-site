"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LeadModal from "./LeadModal";
import { reachGoalOnce } from "@/lib/lead-utils";
import { formatPrice } from "@/lib/personal";
import {
  calcDeduction,
  TAX_PLANS,
  DEFAULT_TAX_PLAN_ID,
  PAYER_KINDS,
  PAYER_NOTES,
  TAX_LIMIT,
  TAX_MAX_REFUND,
  type PayerKind,
} from "@/lib/tax-deduction";

const SOURCE = "Налоговый вычет (калькулятор)";

const field =
  "w-full bg-[#0a0a0a] border border-white/[0.12] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500/60";
const labelCls = "block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2";

/**
 * Калькулятор вычета за спорт. Цены берутся из data/pricing.json через
 * lib/tax-deduction.ts — тех же данных, что рисует /ceny.
 */
export default function TaxDeductionCalc({ showPageLink = true }: { showPageLink?: boolean }) {
  const [payer, setPayer] = useState<PayerKind>("child");
  const [planId, setPlanId] = useState(DEFAULT_TAX_PLAN_ID);
  const [months, setMonths] = useState(12);
  const [people, setPeople] = useState(1);
  const [other, setOther] = useState("");
  const [open, setOpen] = useState(false);

  const touch = () => reachGoalOnce("tax_calc_use");

  const plan = TAX_PLANS.find((p) => p.id === planId) ?? TAX_PLANS[0];
  const otherNum = Number(other.replace(/\D/g, "")) || 0;
  const r = calcDeduction({ pricePerMonth: plan.pricePerMonth, months, people, otherDeductions: otherNum });
  const perMonth = r.perMonthPerPerson;
  const monthsLabel = `${months} мес.`;

  return (
    <div id="vychet-calc" className="max-w-4xl mx-auto scroll-mt-24">
      <div className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-8">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="tax-payer" className={labelCls}>За кого платите</label>
            <select
              id="tax-payer"
              value={payer}
              onChange={(e) => { touch(); setPayer(e.target.value as PayerKind); }}
              className={field}
            >
              {PAYER_KINDS.map((k) => (
                <option key={k.id} value={k.id}>{k.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="tax-plan" className={labelCls}>Абонемент</label>
            <select
              id="tax-plan"
              value={planId}
              onChange={(e) => { touch(); setPlanId(e.target.value); }}
              className={field}
            >
              {TAX_PLANS.map((p) => (
                <option key={p.id} value={p.id}>{p.title} — {formatPrice(p.price)} ₽</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="tax-months" className={labelCls}>Месяцев занятий в году: {months}</label>
            <input
              id="tax-months"
              type="range"
              min={1}
              max={12}
              value={months}
              onChange={(e) => { touch(); setMonths(Number(e.target.value)); }}
              className="w-full accent-blue-500"
            />
          </div>
          <div>
            <label htmlFor="tax-people" className={labelCls}>Сколько человек занимается</label>
            <select
              id="tax-people"
              value={people}
              onChange={(e) => { touch(); setPeople(Number(e.target.value)); }}
              className={field}
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="tax-other" className={labelCls}>Другие социальные вычеты в этом году, ₽ (лечение, обучение) — если есть</label>
            <input
              id="tax-other"
              type="text"
              inputMode="numeric"
              placeholder="0"
              value={other}
              onChange={(e) => { touch(); setOther(e.target.value.replace(/\D/g, "").slice(0, 7)); }}
              className={field}
            />
          </div>
        </div>

        <div className="mt-7 rounded-2xl border border-blue-500/25 bg-gradient-to-r from-blue-500/[0.10] to-cyan-500/[0.05] p-5 sm:p-7" data-testid="tax-result" aria-live="polite">
          <div className="grid sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3 sm:gap-4 text-center">
            <div>
              <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Заплатите</div>
              <div className="text-white font-black text-2xl sm:text-3xl">{formatPrice(r.paid)} ₽</div>
              <div className="text-gray-500 text-xs mt-1">за {monthsLabel}</div>
            </div>
            <ArrowRight size={20} className="hidden sm:block text-blue-400" aria-hidden="true" />
            <div>
              <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Вернёте</div>
              <div className="font-black text-2xl sm:text-3xl bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">{formatPrice(r.refund)} ₽</div>
              <div className="text-gray-500 text-xs mt-1">13% от учтённой суммы</div>
            </div>
            <ArrowRight size={20} className="hidden sm:block text-blue-400" aria-hidden="true" />
            <div>
              <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">Фактически</div>
              <div className="text-white font-black text-2xl sm:text-3xl">{formatPrice(perMonth)} ₽</div>
              <div className="text-gray-500 text-xs mt-1">в месяц{people > 1 ? " на человека" : ""}</div>
            </div>
          </div>
          {r.limitExhausted ? (
            <p className="text-amber-300/90 text-sm leading-relaxed mt-5">
              Другие вычеты уже заняли весь лимит {formatPrice(TAX_LIMIT)} ₽ в год — на спорт вычета не остаётся.
            </p>
          ) : r.limitHit ? (
            <p className="text-amber-300/90 text-sm leading-relaxed mt-5">
              Лимит {formatPrice(TAX_LIMIT)} ₽ в год на все социальные вычеты, максимум {formatPrice(TAX_MAX_REFUND)} ₽
              {otherNum > 0 ? `. С учётом ваших других вычетов к учёту принимается ${formatPrice(r.base)} ₽` : ""}.
            </p>
          ) : null}
          <p className="text-gray-400 text-sm leading-relaxed mt-4">{PAYER_NOTES[payer]}</p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setOpen(true)}
            className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3.5 px-8 rounded-md text-sm hover:opacity-90 transition-opacity"
          >
            Записаться на пробное
          </button>
          {showPageLink && (
            <Link href="/nalogovyj-vychet" className="text-blue-400 text-sm font-semibold hover:underline">
              Как получить вычет →
            </Link>
          )}
        </div>
        <p className="text-gray-500 text-xs leading-relaxed mt-5 text-center max-w-2xl mx-auto">
          Расчёт ориентировочный. Вычет действует за оплаты с 1 января 2027 года. Лимит — {formatPrice(TAX_LIMIT)} ₽ в год на все
          социальные вычеты вместе, максимум к возврату {formatPrice(TAX_MAX_REFUND)} ₽ (при ставке НДФЛ 13%).
        </p>
      </div>
      <LeadModal isOpen={open} onClose={() => setOpen(false)} source={SOURCE} />
    </div>
  );
}
