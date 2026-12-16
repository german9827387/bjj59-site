import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { ImageResponse } from "next/og";
import { PRICE_ITEMS, getPriceItem, type PriceImageKind } from "@/lib/priceFeed";

// Картинки для 2ГИС и Яндекс Бизнеса: PNG 800×800 на каждую позицию прайса.
// Данные статичны до деплоя, поэтому все 15 PNG рисуются на сборке;
// неизвестный id → 404 (dynamicParams = false).
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return PRICE_ITEMS.map((i) => ({ id: i.id }));
}

const SIZE = 800;

// Manrope (SIL OFL 1.1), статические начертания из вариативного шрифта;
// кириллица и «₽» есть в обоих. Лицензия — assets/fonts/OFL.txt.
// Пути заданы через new URL(..., import.meta.url), чтобы сборщик видел
// файлы и не трассировал весь проект.
const FONT_MEDIUM = new URL("../../../assets/fonts/Manrope-Medium.ttf", import.meta.url);
const FONT_BOLD = new URL("../../../assets/fonts/Manrope-ExtraBold.ttf", import.meta.url);

const PHOTOS: Record<PriceImageKind, URL> = {
  group: new URL("../../../public/bjj.jpg", import.meta.url),
  personal: new URL("../../../public/boxing.jpg", import.meta.url),
  gift: new URL("../../../public/gym2.jpg", import.meta.url),
};

const read = (u: URL) => readFile(fileURLToPath(u));

async function photoDataUri(kind: PriceImageKind): Promise<string> {
  const buf = await read(PHOTOS[kind]);
  return `data:image/jpeg;base64,${buf.toString("base64")}`;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const item = getPriceItem(id);
  if (!item) return new Response("Not found", { status: 404 });

  const [medium, bold, photo] = await Promise.all([
    read(FONT_MEDIUM),
    read(FONT_BOLD),
    photoDataUri(item.image),
  ]);

  const nameSize = item.name.length > 38 ? 44 : item.name.length > 24 ? 52 : 60;
  const priceSize = item.priceLabel.length > 8 ? 112 : 136;

  return new ImageResponse(
    (
      <div
        style={{
          width: SIZE,
          height: SIZE,
          display: "flex",
          position: "relative",
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily: "Manrope",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt=""
          width={SIZE}
          height={SIZE}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: SIZE,
            height: SIZE,
            objectFit: "cover",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: SIZE,
            height: SIZE,
            display: "flex",
            background:
              "linear-gradient(180deg, rgba(10,10,10,0.82) 0%, rgba(10,10,10,0.72) 45%, rgba(10,10,10,0.92) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: SIZE,
            height: SIZE,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 56,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: 2,
              color: "#e9e9e9",
            }}
          >
            GS academy
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontSize: nameSize,
                fontWeight: 800,
                lineHeight: 1.12,
                marginBottom: 28,
              }}
            >
              {item.name}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: priceSize,
                fontWeight: 800,
                lineHeight: 1,
              }}
            >
              {item.priceLabel}
            </div>
            {item.note ? (
              <div
                style={{
                  display: "flex",
                  fontSize: 32,
                  fontWeight: 500,
                  marginTop: 18,
                  color: "#d4d4d4",
                }}
              >
                {item.note}
              </div>
            ) : null}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 500,
              color: "#bdbdbd",
            }}
          >
            Пермь, ул. Аркадия Гайдара, 8б
          </div>
        </div>
      </div>
    ),
    {
      width: SIZE,
      height: SIZE,
      fonts: [
        { name: "Manrope", data: medium, weight: 500, style: "normal" },
        { name: "Manrope", data: bold, weight: 800, style: "normal" },
      ],
    },
  );
}
