import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import {
  DIRECTION_LABEL,
  getDirection,
  getWeeklySchedule,
  slotAudience,
  type DaySlot,
  type WeeklySchedule,
} from "@/lib/schedule";
import { LandingSection, InfoCards } from "./LandingPage";

/**
 * Расписание для посадочных страниц: тот же недельный шаблон, что у /schedule
 * (lib/schedule.ts), но отфильтрованный по типу занятия. Расписания нет —
 * блока нет, как и на /schedule: подставлять выдуманные часы нельзя.
 */

const DAYS: { day: number; label: string }[] = [
  { day: 1, label: "Понедельник" },
  { day: 2, label: "Вторник" },
  { day: 3, label: "Среда" },
  { day: 4, label: "Четверг" },
  { day: 5, label: "Пятница" },
  { day: 6, label: "Суббота" },
];

const DAY_SHORT: Record<number, string> = { 1: "пн", 2: "вт", 3: "ср", 4: "чт", 5: "пт", 6: "сб" };

export type ScheduleAudience = "kids" | "adults";

const isKids = (s: DaySlot) => s.type === "kids";

function filterDays(schedule: WeeklySchedule, audience: ScheduleAudience) {
  return DAYS.map((d) => ({
    ...d,
    slots: (schedule[d.day] ?? []).filter((s) => (audience === "kids" ? isKids(s) : !isKids(s))),
  })).filter((d) => d.slots.length > 0);
}

export async function LandingSchedule({
  audience,
  eyebrow,
  title,
  accentWord,
  lead,
}: {
  audience: ScheduleAudience;
  eyebrow: string;
  title: string;
  accentWord?: string;
  lead?: string;
}) {
  const schedule = await getWeeklySchedule();
  const days = filterDays(schedule, audience);
  if (!days.length) return null;

  return (
    <LandingSection eyebrow={eyebrow} title={title} accentWord={accentWord} lead={lead} tone="navy" id="schedule">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {days.map((d) => (
          <div key={d.day} className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
            <h3 className="text-white font-black text-base mb-3 flex items-center gap-2">
              <CalendarDays size={15} className="text-blue-400" aria-hidden="true" />
              {d.label}
            </h3>
            <ul className="space-y-2.5">
              {d.slots.map((s) => {
                const who = slotAudience(s);
                return (
                  <li key={`${s.startTime}-${s.title}-${s.location}`} className="flex gap-3 text-sm">
                    <span className="font-black text-white tabular-nums shrink-0 w-12">{s.startTime}</span>
                    <span className="min-w-0">
                      <span className="text-gray-200 font-semibold">{DIRECTION_LABEL[getDirection(s.title)]}</span>
                      {who && <span className="text-gray-400">, {who}</span>}
                      {s.type === "gi" && <span className="text-gray-500"> · Gi</span>}
                      {s.type === "nogi" && <span className="text-gray-500"> · No-Gi</span>}
                      <span className="flex items-center gap-1 text-gray-500 text-xs mt-0.5">
                        <MapPin size={11} aria-hidden="true" />
                        {s.location}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-center text-gray-500 text-xs mt-6">
        Первое занятие бесплатно, группу подберёт тренер. Полное расписание всех направлений —{" "}
        <Link href="/schedule" className="text-blue-400 hover:underline">на странице расписания</Link>.
      </p>
    </LandingSection>
  );
}

/** Возрастные группы детей из расписания: какие дисциплины и по каким дням идут в каждой. */
const KID_BANDS: { audience: string; title: string; desc: string }[] = [
  {
    audience: "Дети, от 3 лет",
    title: "Малыши — от 3 лет",
    // Текст — из FAQ главной (components/FAQ.tsx, вопрос про 3–5 лет).
    desc: "У малышей 3–5 лет занятия проходят в игровой форме: гимнастика, координация, базовые движения. Никакого контактного спарринга — только развитие и удовольствие.",
  },
  {
    audience: "Дети, 6–9 лет",
    title: "6–9 лет",
    // Текст — из components/ForWhom.tsx (вкладка «Для детей», вопрос «Не покалечат?»).
    desc: "Первые месяцы — только техника без контакта. Спарринги вводим постепенно, когда ребёнок готов, под контролем тренера.",
  },
  {
    audience: "Дети, 10–14 лет",
    title: "10–14 лет",
    desc: "Группа для подростков. Нагрузка растёт постепенно: сначала техника, потом спарринги, когда ребёнок готов.",
  },
];

export async function KidsGroups() {
  const schedule = await getWeeklySchedule();
  const slots = Object.entries(schedule).flatMap(([day, list]) =>
    list.filter(isKids).map((s) => ({ day: Number(day), s }))
  );
  if (!slots.length) return null;

  const items = KID_BANDS.map((band) => {
    const mine = slots.filter(({ s }) => slotAudience(s) === band.audience);
    const dirs = [...new Set(mine.map(({ s }) => DIRECTION_LABEL[getDirection(s.title)]))];
    const days = [...new Set(mine.map(({ day }) => day))].sort((a, b) => a - b).map((d) => DAY_SHORT[d]);
    const meta = mine.length ? `${dirs.join(" и ")} · ${days.join(", ")}` : undefined;
    return { title: band.title, desc: band.desc, meta, has: mine.length > 0 };
  }).filter((i) => i.has);

  return (
    <LandingSection
      eyebrow="Возрастные группы"
      title="Группы по возрасту:"
      accentWord="3+, 6–9 и 10–14 лет"
      lead="Дети занимаются с ровесниками, в своём темпе. Есть и группы «7+» по джиу-джитсу — они в расписании ниже."
    >
      <InfoCards items={items.map(({ title, desc, meta }) => ({ title, desc, meta }))} />
    </LandingSection>
  );
}
