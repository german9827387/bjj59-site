import pricingJson from "@/data/pricing.json";

/**
 * Социальный вычет за физкультурно-оздоровительные услуги.
 * Параметры закона (не настройки сайта): ставка НДФЛ 13%, общий годовой лимит
 * социальных вычетов 150 000 ₽, максимум к возврату — 19 500 ₽.
 */
export const TAX_RATE = 0.13;
export const TAX_LIMIT = 150_000;
export const TAX_MAX_REFUND = Math.round(TAX_LIMIT * TAX_RATE);

export interface DeductionInput {
  /** Цена за один месяц занятий на одного человека, ₽. */
  pricePerMonth: number;
  /** Сколько месяцев оплачено (1–12). */
  months: number;
  /** Сколько человек занимается (1–4). */
  people: number;
  /** Другие социальные вычеты за год (лечение, обучение), ₽. */
  otherDeductions: number;
}

export interface DeductionResult {
  paid: number;
  /** Сумма, с которой считается возврат (после лимита). */
  base: number;
  refund: number;
  /** Фактическая цена в месяц на одного человека после возврата. */
  perMonthPerPerson: number;
  /** Платёж не поместился в оставшийся лимит. */
  limitHit: boolean;
  /** Лимит целиком выбран другими вычетами, на вычет за спорт ничего не осталось. */
  limitExhausted: boolean;
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function calcDeduction(input: DeductionInput): DeductionResult {
  const months = clamp(Math.round(input.months) || 1, 1, 12);
  const people = clamp(Math.round(input.people) || 1, 1, 4);
  const other = Math.max(0, Number.isFinite(input.otherDeductions) ? input.otherDeductions : 0);
  const price = Math.max(0, input.pricePerMonth);

  const paid = Math.round(price * months * people);
  const room = Math.max(0, TAX_LIMIT - other);
  const base = Math.min(paid, room);
  const refund = Math.round(base * TAX_RATE);
  return {
    paid,
    base,
    refund,
    perMonthPerPerson: Math.round((paid - refund) / months / people),
    limitHit: paid > room,
    limitExhausted: room === 0,
  };
}

/** «6 500» → 6500. */
export function parsePrice(s: string): number {
  return Number(s.replace(/\D/g, "")) || 0;
}

/** Возврат с одной оплаты по цене карточки, ₽, вниз до рубля. */
export function refundFromPrice(price: string): number {
  // Сначала до копеек: иначе двоичная погрешность могла бы срезать целый рубль.
  return Math.floor(Math.round(parsePrice(price) * TAX_RATE * 100) / 100);
}

/**
 * Абонементы для калькулятора: те же записи data/pricing.json, что рисует /ceny.
 * Цена приводится к месяцу делением на срок; срок (в месяцах) — свойство
 * тарифа, а не цена, в данных его нет, поэтому задан здесь по id.
 */
const PERIOD_MONTHS: Record<string, number> = {
  eight: 1,
  monthly: 1,
  quarterly: 3,
  halfyear: 6,
  "two-groups": 1,
};

export interface TaxPlan {
  id: string;
  title: string;
  /** Цена за срок как на карточке, ₽. */
  price: number;
  periodMonths: number;
  pricePerMonth: number;
}

export const TAX_PLANS: TaxPlan[] = pricingJson
  .filter((p) => p.id in PERIOD_MONTHS)
  .map((p) => {
    const price = parsePrice(p.price);
    const periodMonths = PERIOD_MONTHS[p.id];
    return { id: p.id, title: p.title, price, periodMonths, pricePerMonth: price / periodMonths };
  });

export const DEFAULT_TAX_PLAN_ID = "monthly";

export const PAYER_KINDS = [
  { id: "self", label: "За себя" },
  { id: "child", label: "За ребёнка до 18" },
  { id: "student", label: "За студента-очника до 24" },
  { id: "parent", label: "За родителя-пенсионера" },
] as const;
export type PayerKind = (typeof PAYER_KINDS)[number]["id"];

/** Пояснение под результатом: кто и что оформляет. */
export const PAYER_NOTES: Record<PayerKind, string> = {
  self: "Вычет оформляете вы, если у вас есть доход, с которого удерживается НДФЛ 13%.",
  child: "Вычет оформляет работающий официально родитель, который платит за занятия ребёнка.",
  student: "Нужна справка об очном обучении; вычет оформляет тот, кто платит и платит НДФЛ.",
  parent: "Вычет оформляет плательщик с доходом, облагаемым НДФЛ 13%, за родителя-пенсионера.",
};
