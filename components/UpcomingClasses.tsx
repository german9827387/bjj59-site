import { getWeeklySchedule } from "@/lib/schedule";
import UpcomingClassesClient from "./UpcomingClassesClient";

/**
 * «Ближайшие тренировки» на главной. Серверная часть только достаёт недельный
 * шаблон — тот же, что у /schedule (lib/schedule.ts). Какие занятия ближайшие,
 * считает клиент по текущему пермскому времени: страница собирается заранее, и
 * посчитанное на сервере застыло бы на моменте сборки.
 *
 * Расписание не пришло — блока нет, как и на /schedule.
 */
export default async function UpcomingClasses() {
  const schedule = await getWeeklySchedule();
  if (!Object.keys(schedule).length) return null;
  return <UpcomingClassesClient schedule={schedule} />;
}
