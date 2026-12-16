/**
 * Расписание групповых тренировок — один источник для /schedule и блока
 * «Ближайшие тренировки» на главной.
 *
 * Данные приходят из API соседнего проекта (g-sacademy.vercel.app). Это
 * недельная проекция на ~3 месяца вперёд: каждая дата повторяет свой день
 * недели, праздников и отмен в ней нет. Поэтому обе витрины строятся из
 * одного недельного шаблона «день недели → занятия».
 */

export interface ScheduleClass {
  id: string;
  title: string;
  instructor: string;
  startTime: string;
  endTime: string;
  date: string;
  type: string;
  location: string;
}

export interface DaySlot {
  title: string;
  instructor: string;
  startTime: string;
  endTime: string;
  type: string;
  location: string;
}

/** День недели (0 = воскресенье) → занятия дня по времени начала. */
export type WeeklySchedule = Record<number, DaySlot[]>;

export type ScheduleDirection = "bjj" | "boxing" | "mma";

const SCHEDULE_URL = "https://g-sacademy.vercel.app/api/schedule";

/** Направление — по названию занятия (в API отдельного поля нет). */
export function getDirection(title: string): ScheduleDirection {
  const t = title.toLowerCase();
  if (t.includes("бокс")) return "boxing";
  if (t.includes("мма") || t.includes("mma")) return "mma";
  return "bjj";
}

export const DIRECTION_LABEL: Record<ScheduleDirection, string> = {
  bjj: "Джиу-джитсу",
  boxing: "Бокс",
  mma: "ММА",
};

export async function getWeeklySchedule(): Promise<WeeklySchedule> {
  try {
    const res = await fetch(SCHEDULE_URL, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return {};
    const data: { classes: ScheduleClass[] } = await res.json();

    const grouped: Record<number, Map<string, DaySlot>> = {};

    for (const cls of data.classes) {
      // "2026-12-16" разбирается как полночь UTC; день недели берём тоже по
      // UTC, чтобы он не зависел от часового пояса сервера.
      const dayOfWeek = new Date(cls.date).getUTCDay(); // 0=Sun
      if (dayOfWeek === 0) continue; // skip Sunday

      if (!grouped[dayOfWeek]) grouped[dayOfWeek] = new Map();

      const key = `${cls.startTime}-${cls.title.trim()}-${cls.instructor.trim()}`;
      if (!grouped[dayOfWeek].has(key)) {
        grouped[dayOfWeek].set(key, {
          title: cls.title.trim(),
          instructor: cls.instructor.trim(),
          startTime: cls.startTime,
          endTime: cls.endTime,
          type: cls.type,
          location: cls.location,
        });
      }
    }

    const result: WeeklySchedule = {};
    for (const [day, map] of Object.entries(grouped)) {
      result[Number(day)] = Array.from(map.values()).sort((a, b) =>
        a.startTime.localeCompare(b.startTime)
      );
    }
    return result;
  } catch {
    return {};
  }
}

/**
 * Кому занятие — из названия: «Джиу-джитсу 19.00  6-9» → «Дети, 6–9 лет»,
 * «Джиу Начинающие 14+» → «Начинающие, от 14 лет». Время в названии
 * («19.00», «9-00») за возраст не принимается: у возраста вторая часть
 * диапазона не начинается с нуля. Если возраста в названии нет — пустая
 * строка: придумывать аудиторию за расписание нельзя.
 */
export function slotAudience(slot: Pick<DaySlot, "title" | "type">): string {
  const m = slot.title.match(/(\d{1,2})\s*(?:(\+)|[-–]\s*([1-9]\d?))(?:\s*лет)?\s*$/);
  const age = m ? (m[2] ? `от ${m[1]} лет` : `${m[1]}–${m[3]} лет`) : "";
  const parts: string[] = [];
  if (/начина/i.test(slot.title)) parts.push("Начинающие");
  else if (slot.type === "kids") parts.push("Дети");
  if (age) parts.push(age);
  return parts.join(", ");
}

/** Пермь живёт по Asia/Yekaterinburg: UTC+5 круглый год, перевода часов нет с 2014 года. */
export const PERM_UTC_OFFSET_MIN = 5 * 60;

export interface DayAhead {
  /** 0 — сегодня, 1 — завтра и т. д. (по пермскому календарю). */
  dayOffset: number;
  /** День недели, 0 = воскресенье. */
  weekday: number;
  /** Занятия дня по времени начала. */
  slots: DaySlot[];
}

/**
 * Что показать в «Ближайших тренировках» на момент `nowMs` (пермское время):
 * все ещё не начавшиеся занятия сегодня; если таких нет, все занятия ближайшего
 * следующего дня, в котором они есть (воскресенье без занятий пропускается).
 * Расписания нет совсем — null.
 */
export function dayAhead(schedule: WeeklySchedule, nowMs: number): DayAhead | null {
  const perm = new Date(nowMs + PERM_UTC_OFFSET_MIN * 60_000);
  const today = perm.getUTCDay();
  const hhmm = `${String(perm.getUTCHours()).padStart(2, "0")}:${String(perm.getUTCMinutes()).padStart(2, "0")}`;

  for (let dayOffset = 0; dayOffset < 8; dayOffset++) {
    const weekday = (today + dayOffset) % 7;
    const all = schedule[weekday] ?? [];
    const slots = dayOffset === 0 ? all.filter((s) => s.startTime > hhmm) : all;
    if (slots.length) return { dayOffset, weekday, slots };
  }
  return null;
}
