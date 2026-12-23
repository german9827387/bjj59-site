import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { getDirection, getWeeklySchedule, slotAudience } from "@/lib/schedule";
import { LandingSection } from "./LandingPage";

/**
 * Расписание бокса (детского или взрослого): тот же недельный шаблон, что у /schedule
 * (lib/schedule.ts), отфильтрованный по аудитории (type === "kids" или нет) + «направление — бокс».
 * Расписания нет — блока нет: подставлять выдуманные часы нельзя.
 */

const DAYS: { day: number; label: string }[] = [
  { day: 1, label: "Понедельник" },
  { day: 2, label: "Вторник" },
  { day: 3, label: "Среда" },
  { day: 4, label: "Четверг" },
  { day: 5, label: "Пятница" },
  { day: 6, label: "Суббота" },
];

export default async function BoxingSchedule({ audience }: { audience: "kids" | "adults" }) {
  const schedule = await getWeeklySchedule();
  const days = DAYS.map((d) => ({
    ...d,
    slots: (schedule[d.day] ?? []).filter((s) => (s.type === "kids") === (audience === "kids") && getDirection(s.title) === "boxing"),
  })).filter((d) => d.slots.length > 0);
  if (!days.length) return null;

  return (
    <LandingSection
      eyebrow="Расписание"
      title={audience === "kids" ? "Расписание детского" : "Расписание бокса для"}
      accentWord={audience === "kids" ? "бокса" : "взрослых"}
      lead="Занятия идут на ул. Аркадия Гайдара 8б, в Мотовилихинском районе (Городские Горки)."
      tone="navy"
      id="schedule"
    >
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
                      <span className="text-gray-200 font-semibold">Бокс</span>
                      {who && <span className="text-gray-400">, {who}</span>}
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
        Первое занятие бесплатно, группу подберёт тренер. Расписание всех направлений —{" "}
        <Link href="/schedule" className="text-blue-400 hover:underline">на странице расписания</Link>.
      </p>
    </LandingSection>
  );
}
