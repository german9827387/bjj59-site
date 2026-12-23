import { Trophy } from "lucide-react";
import { LandingSection } from "./LandingPage";

/**
 * Блок «Спортсмены клуба» для посадочных. Записи скопированы дословно из
 * массива hallOfFame в components/Results.tsx (имя, турнир, медаль), только с
 * медалью; подписи — «спортсмен GS academy» по решению владельца 23.12.2026.
 * При изменении зала славы сверять вручную.
 */
type Medal = "gold" | "silver" | "bronze";
export interface Athlete {
  name: string;
  event: string;
  medal: Medal;
}

const MEDAL_LABEL: Record<Medal, string> = { gold: "Золото", silver: "Серебро", bronze: "Бронза" };
const MEDAL_CLS: Record<Medal, string> = {
  gold: "text-yellow-400",
  silver: "text-gray-300",
  bronze: "text-orange-400",
};

export const ATHLETES_WORLD_RUSSIA: Athlete[] = [
  { name: "Шестериков Герман", event: "Чемпионат мира AJP", medal: "gold" },
  { name: "Амазарян Тигран", event: "Чемпионат мира ACB", medal: "gold" },
  { name: "Коломыцев Данил", event: "Чемпионат мира AJP", medal: "silver" },
  { name: "Шестериков Герман", event: "Чемпионат России AJP", medal: "gold" },
  { name: "Хайкис Александр", event: "Чемпионат мира ACBJJ", medal: "gold" },
  { name: "Прилипко Илья", event: "Чемпионат России AJP 2019", medal: "gold" },
];

export const ATHLETES_BOXING: Athlete[] = [
  { name: "Баранов Максим", event: "Турнир по боксу", medal: "gold" },
  { name: "Захаров Артемий", event: "Первенство Пермского края по боксу — многократный победитель", medal: "gold" },
  { name: "Захаров Артемий", event: "Всероссийские и международные турниры по боксу", medal: "gold" },
];

export default function AthletesBlock({
  items,
  title = "Спортсмены",
  accentWord = "клуба",
  lead,
}: {
  items: Athlete[];
  title?: string;
  accentWord?: string;
  lead?: string;
}) {
  return (
    <LandingSection eyebrow="Результаты" title={title} accentWord={accentWord} lead={lead} tone="navy">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto" data-testid="athletes">
        {items.map((a) => (
          <li key={`${a.name}-${a.event}`} className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-5 flex gap-4">
            <Trophy size={22} className={`${MEDAL_CLS[a.medal]} shrink-0 mt-0.5`} aria-hidden="true" />
            <div>
              <p className="text-white font-bold text-sm">{a.name}</p>
              <p className="text-gray-500 text-xs mb-1">спортсмен GS academy</p>
              <p className="text-gray-300 text-sm">
                {a.event} · <span className={`font-semibold ${MEDAL_CLS[a.medal]}`}>{MEDAL_LABEL[a.medal]}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </LandingSection>
  );
}
