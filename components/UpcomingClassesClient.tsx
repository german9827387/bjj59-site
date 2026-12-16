"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import LeadModal from "./LeadModal";
import Reveal from "./Reveal";
import {
  DIRECTION_LABEL,
  getDirection,
  slotAudience,
  dayAhead,
  type DayAhead,
  type DaySlot,
  type WeeklySchedule,
} from "@/lib/schedule";

/**
 * Сколько плиток рисует SSR-заглушка. В реальном расписании в дне 9 или 13
 * занятий, а позже вечером остаётся меньше; заглушка рисуется в компактном виде
 * и берёт 10: так пять строк на телефоне и три на десктопе, а подмена на данные
 * сдвигает вёрстку не больше чем на строку-две (замер — в отчёте).
 */
const PLACEHOLDERS = 10;

/** Больше стольких занятий — компактные плитки вместо крупных карточек: 13 крупных карточек на телефоне это ~7 экранов. */
const COMPACT_OVER = 8;

const WEEKDAY_SHORT = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
const WEEKDAY_IN = ["в воскресенье", "в понедельник", "во вторник", "в среду", "в четверг", "в пятницу", "в субботу"];

const DIR_ACCENT: Record<string, string> = {
  bjj: "#60a5fa",
  boxing: "#fbbf24",
  mma: "#c084fc",
};

const TYPE_BADGE: Record<string, string> = { gi: "Gi", nogi: "No-Gi" };

/**
 * Текущая минута как внешнее хранилище. На сервере и при гидратации — null:
 * разметка совпадает с серверной (заглушки), сразу после гидратации React
 * перерисовывает блок с настоящим временем. Раз в минуту список обновляется,
 * чтобы начавшееся занятие ушло из «ближайших» без перезагрузки.
 */
function subscribeMinute(cb: () => void) {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
}
const minuteNow = () => Math.floor(Date.now() / 60_000);
const minuteServer = () => null;

function dayTitle(d: DayAhead): string {
  if (d.dayOffset === 0) return "сегодня";
  if (d.dayOffset === 1) return "завтра";
  return WEEKDAY_IN[d.weekday];
}

function dayEyebrow(d: DayAhead): string {
  const wd = WEEKDAY_SHORT[d.weekday];
  if (d.dayOffset === 0) return `Сегодня, ${wd}`;
  if (d.dayOffset === 1) return `Завтра, ${wd}`;
  return `Ближайший день: ${wd}`;
}

/**
 * Карточка и её заглушка — одна разметка с одинаковыми высотами строк, чтобы
 * подмена заглушки на данные не сдвигала вёрстку.
 */
function ClassCard({ slot, compact, onBook }: { slot: DaySlot | null; compact: boolean; onBook: () => void }) {
  const dir = slot ? getDirection(slot.title) : "bjj";
  const accent = slot ? DIR_ACCENT[dir] : "rgba(148,178,222,0.25)";
  const audience = slot ? slotAudience(slot) : "";
  const badge = slot ? TYPE_BADGE[slot.type] : undefined;
  const ph = "rounded bg-white/[0.06] text-transparent select-none";

  return (
    <div
      className={`relative flex flex-col h-full rounded-xl border border-white/[0.08] bg-white/[0.03] overflow-hidden ${compact ? "p-3" : "p-4 sm:p-5"}`}
      aria-hidden={slot ? undefined : true}
    >
      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: accent }} />
      <div className={`flex items-center justify-between gap-2 ${compact ? "h-6 mt-1" : "h-7 mt-1"}`}>
        <div className={`flex items-baseline gap-1 whitespace-nowrap min-w-0 text-white font-black tracking-tight ${compact ? "text-lg" : "text-xl sm:text-2xl"} ${slot ? "" : ph}`}>
          {slot ? slot.startTime : "00:00"}
          <span className="text-gray-500 text-[11px] sm:text-sm font-semibold">{slot ? `–${slot.endTime}` : ""}</span>
        </div>
        {badge && (
          <span className="shrink-0 whitespace-nowrap text-[10px] font-black px-1 py-0.5 rounded-md border border-white/40 text-white leading-none">
            {badge}
          </span>
        )}
      </div>
      <div className={`mt-1.5 h-5 text-sm font-bold truncate ${slot ? "" : ph}`} style={slot ? { color: accent } : undefined}>
        {slot ? DIRECTION_LABEL[dir] : "Направление"}
      </div>
      <div className={`mt-0.5 h-5 text-gray-400 text-[13px] truncate ${slot ? "" : ph}`}>
        {slot ? audience || " " : "Возраст"}
      </div>
      <button
        type="button"
        onClick={onBook}
        disabled={!slot}
        tabIndex={slot ? undefined : -1}
        className={`mt-auto w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-sm rounded-md hover:opacity-90 transition-opacity disabled:opacity-30 ${compact ? "py-2 mt-3" : "py-2.5 mt-4"}`}
      >
        Записаться
      </button>
    </div>
  );
}

export default function UpcomingClassesClient({ schedule }: { schedule: WeeklySchedule }) {
  const minute = useSyncExternalStore(subscribeMinute, minuteNow, minuteServer);
  const [modalOpen, setModalOpen] = useState(false);

  const day = useMemo(() => (minute === null ? null : dayAhead(schedule, minute * 60_000)), [schedule, minute]);
  // Заглушка (SSR и первая отрисовка) и «клиент посчитал, занятий нет» — разные состояния.
  const compact = !!day && day.slots.length > COMPACT_OVER;
  if (minute !== null && !day) return null;

  return (
    <section id="upcoming" className="relative py-16 lg:py-20 bg-[#0a0a0a]">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
          <div>
            <span className="text-blue-500 text-xs font-medium uppercase tracking-widest">
              {day ? dayEyebrow(day) : "Можно прийти уже"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">
              Тренировки{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                {day ? dayTitle(day) : "сегодня"}
              </span>
            </h2>
          </div>
          <Link
            href="/schedule"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-semibold transition-colors"
          >
            <CalendarDays size={16} />
            Всё расписание
            <ArrowRight size={15} />
          </Link>
        </Reveal>

        <div className={`grid grid-cols-2 lg:grid-cols-4 ${compact ? "gap-2.5 sm:gap-3" : "gap-3 sm:gap-4"}`}>
          {(day ? day.slots : Array.from({ length: PLACEHOLDERS }, () => null)).map((slot, i) => (
            <ClassCard
              key={slot ? `${slot.startTime}-${slot.title}-${slot.instructor}` : i}
              slot={slot}
              compact={day ? compact : true}
              onBook={() => setModalOpen(true)}
            />
          ))}
        </div>
        <p className="mt-4 text-gray-500 text-xs">Первое занятие в каждом направлении — бесплатно.</p>
      </div>
      <LeadModal isOpen={modalOpen} onClose={() => setModalOpen(false)} source="Ближайшие тренировки (главная)" />
    </section>
  );
}
