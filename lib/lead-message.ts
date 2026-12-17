/**
 * Текст уведомления о заявке — чистые функции без сети.
 *
 * Вынесено из app/api/lead/route.ts без изменения логики, чтобы формат
 * сообщения можно было проверить вызовом функции (tmp/programma/tg_check.mts):
 * файл маршрута Next.js не может экспортировать ничего, кроме обработчиков.
 */

/** Экранирование для parse_mode: "HTML" (Telegram требует только эти три). */
export function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Убирает управляющие символы, которые ломают JSON/вывод, и подрезает длину. */
export function clean(val: unknown, max: number): string {
  return String(val ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

const UTM_LABELS: Record<string, string> = {
  utm_source: "Источник",
  utm_medium: "Тип трафика",
  utm_campaign: "Кампания",
  utm_content: "Объявление",
  utm_term: "Ключевое слово",
  yclid: "Клик Яндекс.Директ",
  ysclid: "Клик Яндекс",
  gclid: "Клик Google Ads",
  gbraid: "Клик Google Ads",
  wbraid: "Клик Google Ads",
  fbclid: "Клик Meta",
  rb_clickid: "Клик VK Реклама",
};

/** Ключи, наличие которых означает «трафик размечен». */
const AD_KEYS = Object.keys(UTM_LABELS);

/**
 * Человеческое имя площадки по хосту перехода.
 *
 * Без этого «прямой заход» был свалкой: настоящие прямые заходы, органика
 * Яндекса, переходы из Telegram-канала и закладки выглядели одинаково — и
 * по такой строке нельзя решить, куда вкладывать деньги.
 */
const REFERRER_LABELS: Array<[RegExp, string]> = [
  // Карты идут первыми: их хост совпадает с поисковым, и общее правило
  // ниже подписало бы переход из карточки организации как органику.
  [/(^|\.)yandex\.[a-z.]+\/maps$/, "Яндекс Карты"],
  [/(^|\.)google\.[a-z.]+\/maps$/, "Google Карты"],
  [/(^|\.)yandex\./, "органический поиск Яндекс"],
  [/(^|\.)ya\.ru$/, "органический поиск Яндекс"],
  [/(^|\.)google\./, "органический поиск Google"],
  [/(^|\.)(bing|duckduckgo|mail)\./, "органический поиск"],
  [/(^|\.)vk\.(com|ru)$/, "ВКонтакте"],
  [/(^|\.)(t\.me|telegram\.org|telegram\.me)$/, "Telegram"],
  [/(^|\.)2gis\./, "2ГИС"],
  [/(^|\.)(instagram|facebook)\./, "Instagram/Facebook"],
  [/(^|\.)youtube\./, "YouTube"],
  [/(^|\.)avito\./, "Авито"],
];

function referrerLabel(host: string): string {
  const found = REFERRER_LABELS.find(([re]) => re.test(host));
  return found ? found[1] : `переход с ${host}`;
}

/**
 * Строки блока «Источник трафика» — общие для Telegram и письма.
 *
 * Заявка без меток больше не считается автоматически прямым заходом:
 * Яндекс.Директ с автоматической разметкой присылает только `yclid`, а
 * органика не присылает ничего, кроме referrer'а.
 */
export function trafficLines(utm: Record<string, string>): string[] {
  const lines = AD_KEYS.filter((key) => utm[key]).map(
    (key) => `📌 ${UTM_LABELS[key]}: ${clean(utm[key], 200)}`
  );

  const ref = clean(utm.referrer, 100);

  // Дата перехода приходит, только если он был не сегодня: значит, человек
  // пришёл раньше, а заявку оставил в этот раз напрямую. Без этой подписи
  // «Источник: ВКонтакте» выглядело как ошибка — заходили-то напрямую.
  const at = clean(utm.source_at, 20);
  const when = at ? ` · переход ${at}` : "";

  if (lines.length) {
    if (ref) lines.push(`🔗 Переход с: ${ref}${when}`);
    else if (at) lines.push(`🕓 Переход по метке: ${at}`);
  } else {
    lines.push(`📍 Источник: ${ref ? referrerLabel(ref) : "прямой заход или закладка"}${when}`);
  }

  const first = clean(utm.first_touch, 200);
  if (first) lines.push(`🕓 Первый заход: ${first}`);

  // ClientID печатается отдельно от рекламных ключей и намеренно не входит в
  // AD_KEYS: он есть почти всегда, и попади он туда — заявка с прямого захода
  // перестала бы считаться непромеченной и строка «Источник» исчезла бы.
  // Нужен, чтобы заявку можно было сшить с визитом в Метрике и вернуть
  // обратно офлайн-конверсией «пришёл на пробное».
  const clientId = clean(utm.ym_client_id, 40);
  if (clientId) lines.push(`🆔 ClientID: ${clientId}`);

  return lines;
}

/** Где тренируется человек — ответ формы лид-магнита. Пусто у прочих форм. */
export type LeadCity = "perm" | "other";

/** Какую форму-лид-магнит заполнили. Пусто у прочих форм. */
/** season — заявка на «Сезон онлайн» (/programma#sezon), ответ формы идёт в note. */
export type LeadMagnet = "belt_intro" | "belt_course" | "season";

/** Только значения из белого списка: всё остальное — как будто поля нет. */
export function parseCity(val: unknown): LeadCity | "" {
  return val === "perm" || val === "other" ? val : "";
}

export function parseMagnet(val: unknown): LeadMagnet | "" {
  return val === "belt_intro" || val === "belt_course" || val === "season" ? val : "";
}

/**
 * Пометки над заявкой: что делать с человеком. Стоят первыми строками,
 * чтобы в списке чатов было видно, звонить ли с приглашением на пробное.
 * Без города и лид-магнита пометок нет — текст прежних форм не меняется.
 */
export function markerLines(magnet: LeadMagnet | "", city: LeadCity | ""): string[] {
  const out: string[] = [];
  if (magnet === "season") out.push("🗓 Сезон онлайн — заниматься по программе академии");
  if (magnet === "belt_course") out.push("📚 Заявка на полный курс „Дорога к синему поясу“");
  if (city === "perm") out.push("🥋 Пермь — пригласить на пробное");
  else if (city === "other") {
    if (magnet === "belt_intro") out.push("🌍 Не Пермь — вводные видео „Дорога к синему поясу“");
    else if (magnet === "belt_course") out.push("🌍 Не Пермь — рассказать, как получить доступ к курсу");
    else out.push("🌍 Не Пермь");
  } else if (magnet === "belt_intro") out.push("🎁 Вводные видео „Дорога к синему поясу“");
  return out;
}

export interface LeadMessageFields {
  name: string;
  /** Телефон уже в виде +7 (xxx) xxx-xx-xx. */
  phone: string;
  direction: string;
  dayTime: string;
  note: string;
  source: string;
  /** Время заявки по Перми, строкой. */
  now: string;
  utmLines: string[];
  magnet?: LeadMagnet | "";
  city?: LeadCity | "";
}

/** Строки тела заявки — общие для HTML и простого текста. */
export function leadLines(f: LeadMessageFields): string[] {
  return [
    `👤 Имя: ${f.name || "не указано"}`,
    `📞 Телефон: ${f.phone}`,
    ...(f.direction ? [`🥊 Направление: ${f.direction}`] : []),
    ...(f.dayTime ? [`📅 День и время: ${f.dayTime}`] : []),
    ...(f.note ? [`📝 ${f.note}`] : []),
    `🕐 Время: ${f.now} (Пермь)`,
    ...(f.source ? [`📋 Форма: ${f.source}`] : []),
    "",
    "Источник трафика:",
    ...f.utmLines,
  ];
}

/** Сообщение для parse_mode: "HTML". */
export function telegramHtml(f: LeadMessageFields): string {
  const markers = markerLines(f.magnet ?? "", f.city ?? "");
  return [
    ...markers.map((m) => `<b>${esc(m)}</b>`),
    "🥋 <b>Новая заявка с сайта bjj59.ru</b>",
    "",
    ...leadLines(f).map(esc),
  ].join("\n");
}

/** То же без разметки — запасной вариант, если Telegram не разобрал HTML. */
export function telegramPlain(f: LeadMessageFields): string {
  const markers = markerLines(f.magnet ?? "", f.city ?? "");
  return [...markers, "🥋 Новая заявка с сайта bjj59.ru", "", ...leadLines(f)].join("\n");
}
