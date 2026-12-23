import { PRICE_CATEGORIES, PRICE_ITEMS, SITE_URL } from "@/lib/priceFeed";

// Прайс собирается из data/*.json, которые меняются только коммитом
// (в том числе из админки) и, значит, пересборкой. Поэтому отдаём
// статически: роут рендерится на сборке, а CDN-кэш сбрасывается деплоем.
export const dynamic = "force-static";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const date = new Date().toISOString().slice(0, 16).replace("T", " ");
  const categories = PRICE_CATEGORIES.map(
    (c) => `      <category id="${c.id}">${esc(c.name)}</category>`,
  ).join("\n");
  const offers = PRICE_ITEMS.map(
    (i) => `      <offer id="${esc(i.id)}" available="true">
        <name>${esc(i.name)}</name>
        <vendor>GS academy</vendor>
        <url>${esc(i.url)}</url>
        <price>${Math.round(i.price)}</price>
        <currencyId>RUR</currencyId>
        <categoryId>${i.categoryId}</categoryId>
        <picture>${esc(`${SITE_URL}/price-img/${i.id}`)}</picture>
        <description>${esc(i.description)}</description>
      </offer>`,
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<yml_catalog date="${date}">
  <shop>
    <name>GS academy</name>
    <company>GS academy</company>
    <url>${SITE_URL}</url>
    <currencies>
      <currency id="RUR" rate="1"/>
    </currencies>
    <categories>
${categories}
    </categories>
    <offers>
${offers}
    </offers>
  </shop>
</yml_catalog>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
