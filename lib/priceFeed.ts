import pricingJson from "@/data/pricing.json";
import personalJson from "@/data/personal.json";
import giftJson from "@/data/gift.json";

/**
 * Единый прайс для 2ГИС («Тип загрузки → По ссылке») и Яндекс Бизнеса.
 * Все цены и числа берутся из data/*.json; здесь только состав позиций,
 * названия и формулировки. Потребители: app/price.yml, app/price-img/[id].
 */

export const SITE_URL = "https://www.bjj59.ru";

export type PriceImageKind = "group" | "personal" | "gift";

export type PriceCategory = { id: number; name: string };

export const PRICE_CATEGORIES: PriceCategory[] = [
  { id: 1, name: "Групповые занятия" },
  { id: 2, name: "Персональные тренировки" },
  { id: 3, name: "Подарочные сертификаты" },
];

export type PriceItem = {
  id: string;
  name: string;
  categoryId: number;
  /** Абсолютный URL страницы сайта. */
  url: string;
  /** Целое число рублей; пробное занятие — 0. */
  price: number;
  /** Крупная подпись цены на картинке. */
  priceLabel: string;
  /** Мелкая строка под ценой на картинке (необязательная). */
  note?: string;
  description: string;
  image: PriceImageKind;
};

const DIRECTIONS =
  "BJJ (бразильское джиу-джитсу), грэпплинг и бокс для детей с 3 лет и взрослых. Пермь, ул. Аркадия Гайдара, 8б.";

const NBSP = " ";

function rub(n: number): string {
  return `${n.toLocaleString("en-US").replace(/,/g, NBSP)}${NBSP}₽`;
}

function digits(s: string): number {
  const d = s.replace(/\D/g, "");
  if (!d) throw new Error(`priceFeed: нет числа в «${s}»`);
  return Number(d);
}

type Plan = (typeof pricingJson)[number];

function planById(id: string): Plan {
  const p = pricingJson.find((x) => x.id === id);
  if (!p) throw new Error(`priceFeed: нет тарифа ${id} в data/pricing.json`);
  return p;
}

/** «Заморозка до 14 дней» → «заморозка до 14 дней»; число берётся из features. */
function freezeText(p: Plan): string {
  for (const f of p.features) {
    const m = /Заморозка до (\d+) (д\S*)/.exec(f);
    if (m) return `заморозка до ${m[1]} ${m[2]}`;
  }
  throw new Error(`priceFeed: нет заморозки в ${p.id}`);
}

function personalPlan(id: string): { total: number; sessions: number } {
  for (const f of personalJson.formats) {
    const p = f.plans.find((x) => x.id === id);
    if (p) return { total: p.total, sessions: p.sessions };
  }
  throw new Error(`priceFeed: нет плана ${id} в data/personal.json`);
}

function build(): PriceItem[] {
  const CENY = `${SITE_URL}/ceny`;
  const PERS = `${SITE_URL}/personalnye-trenirovki`;
  const GIFT = `${SITE_URL}/gift`;

  const trial = planById("trial");
  const single = planById("single");
  const eight = planById("eight");
  const monthly = planById("monthly");
  const quarterly = planById("quarterly");
  const halfyear = planById("halfyear");
  const two = planById("two-groups");
  const family = planById("family");

  // «Второй и следующие — 5 500₽»
  const familyNext = digits(
    family.features.find((f) => /^Второй/.test(f)) ?? "",
  );

  const items: PriceItem[] = [
    {
      id: "trial",
      name: "Бесплатное пробное занятие в центре единоборств",
      categoryId: 1,
      url: `${SITE_URL}/`,
      price: digits(trial.price),
      priceLabel: "Бесплатно",
      description: `Первое занятие бесплатно в каждом направлении: экипировка на первый урок, знакомство с тренером, подбор группы. ${DIRECTIONS}`,
      image: "group",
    },
    {
      id: "single",
      name: "Разовое занятие",
      categoryId: 1,
      url: CENY,
      price: digits(single.price),
      priceLabel: rub(digits(single.price)),
      description: `Одно групповое занятие в любом направлении. ${DIRECTIONS}`,
      image: "group",
    },
    {
      id: "eight",
      name: "Абонемент на месяц 8 занятий",
      categoryId: 1,
      url: CENY,
      price: digits(eight.price),
      priceLabel: rub(digits(eight.price)),
      description: `8 групповых занятий в течение месяца, одна группа на выбор, ${freezeText(eight)}. ${DIRECTIONS}`,
      image: "group",
    },
    {
      id: "monthly",
      name: "Абонемент на месяц",
      categoryId: 1,
      url: CENY,
      price: digits(monthly.price),
      priceLabel: rub(digits(monthly.price)),
      note: "3 занятия в неделю",
      description: `3 занятия в неделю в течение месяца, одна группа на выбор, ${freezeText(monthly)}. ${DIRECTIONS}`,
      image: "group",
    },
    {
      id: "quarterly",
      name: "Абонемент на 3 месяца",
      categoryId: 1,
      url: CENY,
      price: digits(quarterly.price),
      priceLabel: rub(digits(quarterly.price)),
      note: "3 занятия в неделю",
      description: `3 занятия в неделю в течение 3 месяцев, одна группа на выбор, ${freezeText(quarterly)}. ${DIRECTIONS}`,
      image: "group",
    },
    {
      id: "halfyear",
      name: "Абонемент на полгода",
      categoryId: 1,
      url: CENY,
      price: digits(halfyear.price),
      priceLabel: rub(digits(halfyear.price)),
      note: "3 занятия в неделю",
      description: `3 занятия в неделю в течение 6 месяцев, одна группа на выбор, ${freezeText(halfyear)}. ${DIRECTIONS}`,
      image: "group",
    },
    {
      id: "two-groups",
      name: "Абонемент на 2 группы (месяц)",
      categoryId: 1,
      url: CENY,
      price: digits(two.price),
      priceLabel: rub(digits(two.price)),
      description: `Занятия в двух группах разных направлений в течение месяца, ${freezeText(two)}. ${DIRECTIONS}`,
      image: "group",
    },
    {
      id: "family",
      name: "Семейный абонемент (месяц)",
      categoryId: 1,
      url: CENY,
      price: digits(family.price),
      priceLabel: rub(digits(family.price)),
      note: `Следующий член семьи — ${rub(familyNext)}`,
      description: `Групповые занятия для семьи, дети и родители, в течение месяца: первый член семьи ${rub(digits(family.price))}, второй и следующие ${rub(familyNext)}, ${freezeText(family)}. ${DIRECTIONS}`,
      image: "group",
    },
  ];

  const solo1 = personalPlan("solo-1");
  items.push({
    id: "solo-1",
    name: "Персональное занятие",
    categoryId: 2,
    url: PERS,
    price: solo1.total,
    priceLabel: rub(solo1.total),
    description: `Занятие один на один с тренером, 1 час: разбор техники, подготовка к соревнованиям и аттестации, возвращение после перерыва. ${DIRECTIONS}`,
    image: "personal",
  });
  for (const n of [5, 10]) {
    const p = personalPlan(`solo-${n}`);
    items.push({
      id: `solo-${n}`,
      name: `Персональные тренировки один на один: ${p.sessions} занятий`,
      categoryId: 2,
      url: PERS,
      price: p.total,
      priceLabel: rub(p.total),
      description: `Блок из ${p.sessions} персональных занятий один на один с тренером, по 1 часу. ${DIRECTIONS}`,
      image: "personal",
    });
  }
  const split1 = personalPlan("split-1");
  items.push({
    id: "split-1",
    name: "Персональная тренировка вдвоём (сплит)",
    categoryId: 2,
    url: PERS,
    price: split1.total,
    priceLabel: rub(split1.total),
    note: "Стоимость за двоих",
    description: `Занятие вдвоём с одним тренером, 1 час; указана стоимость за двоих. ${DIRECTIONS}`,
    image: "personal",
  });
  for (const n of [5, 10]) {
    const p = personalPlan(`split-${n}`);
    items.push({
      id: `split-${n}`,
      name: `Персональные тренировки вдвоём (сплит): ${p.sessions} занятий`,
      categoryId: 2,
      url: PERS,
      price: p.total,
      priceLabel: rub(p.total),
      note: "Стоимость за двоих",
      description: `Блок из ${p.sessions} занятий вдвоём с одним тренером, по 1 часу; указана стоимость за двоих. ${DIRECTIONS}`,
      image: "personal",
    });
  }

  const giftPrices = giftJson.options
    .map((o) => o.price)
    .filter((p): p is number => typeof p === "number");
  const giftMin = Math.min(...giftPrices);
  items.push({
    id: "gift",
    name: "Подарочный сертификат на тренировки",
    categoryId: 3,
    url: GIFT,
    price: giftMin,
    priceLabel: `от${NBSP}${rub(giftMin)}`,
    description: `Сертификат на персональную тренировку или абонемент, действует ${giftJson.validMonths} месяцев. Номиналы от ${rub(giftMin)}. ${DIRECTIONS}`,
    image: "gift",
  });

  return items;
}

export const PRICE_ITEMS: PriceItem[] = build();

export function getPriceItem(id: string): PriceItem | undefined {
  return PRICE_ITEMS.find((i) => i.id === id);
}
