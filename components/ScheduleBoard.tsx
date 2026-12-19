"use client";

import { useState } from "react";
import { Clock, MapPin } from "lucide-react";
import { DIRECTION_LABEL, getDirection, type DaySlot, type WeeklySchedule } from "@/lib/schedule";
import LeadModal from "./LeadModal";

/**
 * Недельная сетка /schedule: фильтр «Для кого» и кликабельные карточки.
 * Клик по карточке открывает обычное окно заявки (LeadModal) с source
 * «Расписание — <название> <день> <время>». Названия и ведущие выводятся
 * как пришли из расписания.
 */

const DIR_STYLES: Record<string, React.CSSProperties> = {
  bjj:    { background: "rgba(30,90,200,0.35)",  borderColor: "rgba(96,165,250,0.7)",  color: "#dbeafe" },
  boxing: { background: "rgba(140,70,5,0.50)",   borderColor: "rgba(251,191,36,0.7)",  color: "#fef3c7" },
  mma:    { background: "rgba(100,30,150,0.45)", borderColor: "rgba(192,132,252,0.7)", color: "#f3e8ff" },
};

const TYPE_BADGE: Record<string, string> = { gi: "Gi", nogi: "No-Gi", kids: "Kids" };
const BADGE_CLS = "border border-white/50 text-white bg-white/5";

const DAYS = [
  { label: "Понедельник", day: 1 },
  { label: "Вторник", day: 2 },
  { label: "Среда", day: 3 },
  { label: "Четверг", day: 4 },
  { label: "Пятница", day: 5 },
  { label: "Суббота", day: 6 },
];

/**
 * Правила фильтра «Для кого» (в API нет отдельного поля аудитории):
 *  - «Дети»: type === "kids" (3+, 6–9, 7+, 10–14);
 *  - «Подростки и взрослые»: всё остальное (gi, nogi, other);
 *  - «Начинающие»: в названии есть «начина» (сейчас одно занятие, «Джиу Начинающие 14+»).
 * «Начинающие» пересекаются со «взрослыми» — это сознательно.
 */
type Audience = "all" | "kids" | "adults" | "beginners";
const FILTERS: { id: Audience; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "kids", label: "Дети" },
  { id: "adults", label: "Подростки и взрослые" },
  { id: "beginners", label: "Начинающие" },
];

function matches(slot: DaySlot, a: Audience): boolean {
  if (a === "kids") return slot.type === "kids";
  if (a === "adults") return slot.type !== "kids";
  if (a === "beginners") return /начина/i.test(slot.title);
  return true;
}

interface Picked {
  slot: DaySlot;
  dayLabel: string;
}

export default function ScheduleBoard({ schedule }: { schedule: WeeklySchedule }) {
  const [audience, setAudience] = useState<Audience>("all");
  const [picked, setPicked] = useState<Picked | null>(null);

  const days = DAYS.map((d) => ({ ...d, classes: (schedule[d.day] || []).filter((c) => matches(c, audience)) }));
  const total = days.reduce((n, d) => n + d.classes.length, 0);

  const card = (cls: DaySlot, dayLabel: string, pad: string) => (
    <button
      type="button"
      onClick={() => setPicked({ slot: cls, dayLabel })}
      aria-label={`Записаться: ${cls.title}, ${dayLabel}, ${cls.startTime}`}
      data-testid="schedule-card"
      className="w-full text-left rounded-xl border text-xs overflow-hidden cursor-pointer hover:brightness-125 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 transition"
      style={DIR_STYLES[getDirection(cls.title)]}
    >
      <div className={`flex items-center justify-between ${pad} pt-2 pb-1.5`}>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3 flex-shrink-0 opacity-70" />
          <span className="font-bold text-[11px]">{cls.startTime}–{cls.endTime}</span>
        </div>
        {TYPE_BADGE[cls.type] && (
          <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-md shrink-0 ${BADGE_CLS}`}>{TYPE_BADGE[cls.type]}</span>
        )}
      </div>
      <div className={`${pad} pb-2.5`}>
        <div className="font-bold leading-tight mb-1">{cls.title}</div>
        <div className="opacity-60 text-[10px]">{cls.instructor}</div>
        <div className="flex items-center gap-1 opacity-50 mt-0.5">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="truncate text-[10px]">{cls.location}</span>
        </div>
        <div className="mt-2 text-[10px] font-bold underline underline-offset-2 opacity-90">Записаться →</div>
      </div>
    </button>
  );

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-8 justify-center items-center" role="group" aria-label="Для кого занятие">
        <span className="text-gray-500 text-xs uppercase tracking-widest mr-1">Для кого:</span>
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setAudience(f.id)}
            aria-pressed={audience === f.id}
            data-testid="schedule-filter"
            className={`px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors ${
              audience === f.id ? "border-blue-400 bg-blue-500/25 text-white" : "border-white/20 bg-white/5 text-gray-300 hover:border-white/40"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">Занятий: {total}</p>

      {total === 0 && <p className="text-center text-gray-500 text-sm mb-8">Для этого фильтра занятий нет.</p>}

      {/* Desktop grid */}
      <div className="hidden md:grid grid-cols-6 gap-3">
        {days.map(({ label, day, classes }) => (
          <div key={day} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
            <div className="px-3 py-3 text-center border-b border-white/[0.06] bg-gradient-to-r from-blue-500/10 to-cyan-500/5">
              <span className="text-white font-bold text-sm tracking-wide">{label}</span>
            </div>
            <div className="p-2 space-y-2">
              {classes.length === 0 ? (
                <div className="text-center text-gray-600 text-xs py-10">{audience === "all" ? "Выходной" : "Нет занятий"}</div>
              ) : (
                classes.map((cls, i) => <div key={i}>{card(cls, label, "px-2.5")}</div>)
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile list */}
      <div className="md:hidden space-y-4">
        {days.map(({ label, day, classes }) => (
          <div key={day} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
            <div className="px-4 py-3 border-b border-white/[0.06] bg-gradient-to-r from-blue-500/10 to-cyan-500/5">
              <span className="text-white font-bold tracking-wide">{label}</span>
            </div>
            {classes.length === 0 ? (
              <div className="text-center text-gray-600 text-sm py-6">{audience === "all" ? "Выходной" : "Нет занятий"}</div>
            ) : (
              <div className="p-3 grid grid-cols-2 gap-2">
                {classes.map((cls, i) => <div key={i}>{card(cls, label, "px-3")}</div>)}
              </div>
            )}
          </div>
        ))}
      </div>

      <LeadModal
        isOpen={picked !== null}
        onClose={() => setPicked(null)}
        source={picked ? `Расписание — ${picked.slot.title} ${picked.dayLabel} ${picked.slot.startTime}` : "Расписание"}
        direction={picked ? DIRECTION_LABEL[getDirection(picked.slot.title)] : undefined}
        dayTime={picked ? `${picked.dayLabel} ${picked.slot.startTime}` : undefined}
      />
    </>
  );
}
