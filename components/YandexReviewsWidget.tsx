import settingsJson from "@/data/settings.json";

/**
 * Официальный виджет отзывов Яндекс Карт (iframe с yandex.ru, CSP frame-src
 * его уже пропускает). ПРЕВЬЮ: на главной выключен, включается переменной
 * окружения NEXT_PUBLIC_YANDEX_REVIEWS_WIDGET=1 — см. Reviews.tsx.
 *
 * id организации не хардкодим — берём из ссылки на карточку в
 * data/settings.json (contacts.yandexMaps): сменят карточку в админке —
 * виджет пойдёт за ней. Ссылки нет или id не разобрался — виджета нет.
 */
export const YANDEX_REVIEWS_WIDGET_ON = process.env.NEXT_PUBLIC_YANDEX_REVIEWS_WIDGET === "1";

function yandexOrgId(): string | null {
  const url = settingsJson.contacts.yandexMaps ?? "";
  return url.match(/\/maps\/org\/[^/]+\/(\d+)/)?.[1] ?? null;
}

export default function YandexReviewsWidget() {
  const id = yandexOrgId();
  if (!id) return null;
  return (
    <div className="mx-auto mb-12 w-full max-w-[560px]">
      <div className="relative w-full h-[640px] sm:h-[800px] overflow-hidden rounded-lg">
        <iframe
          src={`https://yandex.ru/maps-reviews-widget/${id}?comments`}
          title="Отзывы о GS academy на Яндекс Картах"
          loading="lazy"
          className="w-full h-full rounded-lg border border-[#e6e6e6] box-border"
        />
      </div>
      <a
        href={settingsJson.contacts.yandexMaps}
        target="_blank"
        rel="noopener noreferrer"
        className="block mt-2 text-center text-[10px] text-gray-500 hover:text-gray-300"
      >
        GS academy на карте Перми — Яндекс Карты
      </a>
    </div>
  );
}
