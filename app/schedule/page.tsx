import { CalendarDays } from "lucide-react";
import ScheduleBoard from "@/components/ScheduleBoard";

// Данные и разбор расписания — общие с блоком «Ближайшие тренировки» на главной.
import { getWeeklySchedule } from "@/lib/schedule";

import type { Metadata } from "next";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";

export const metadata: Metadata = {
  title: "Расписание тренировок в Перми: BJJ, бокс, грэпплинг | GS academy",
  description: "Расписание тренировок по BJJ, боксу и грэпплингу в Перми — GS academy, Мотовилиха, ул. Аркадия Гайдара 8б. Выберите время и запишитесь на бесплатное занятие.",
  keywords: ["расписание тренировок Пермь", "BJJ расписание", "бокс расписание Пермь", "GS academy расписание"],
  alternates: { canonical: "https://www.bjj59.ru/schedule" },
  openGraph: {
    title: "Расписание тренировок в Перми: BJJ, бокс, грэпплинг | GS academy",
    description: "Расписание занятий по единоборствам в Перми. BJJ, бокс, грэпплинг.",
    url: "https://www.bjj59.ru/schedule",
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/hero-poster.jpg", width: 1280, height: 720, alt: "Расписание GS academy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Расписание тренировок в Перми: BJJ, бокс, грэпплинг | GS academy",
    description: "Расписание занятий по единоборствам в Перми.",
    images: ["/hero-poster.jpg"],
  },
};

export default async function SchedulePage() {
  const schedule = await getWeeklySchedule();

  return (
    <>
      <div className="relative min-h-screen bg-[#0d1525] pt-24 pb-20 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(59,130,246,0.12),transparent)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_100%,rgba(6,182,212,0.06),transparent)] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#3B82F6 1px, transparent 1px), linear-gradient(90deg, #3B82F6 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-md px-4 py-2 mb-6">
              <CalendarDays className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-xs font-medium tracking-widest">
                GS academy
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
              Еженедельное{" "}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 text-transparent bg-clip-text">
                расписание
              </span>{" "}
              тренировок в Перми
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Выбери удобное время и направление — тренировки проходят каждый день
            </p>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center items-center">
            <span className="text-gray-500 text-xs uppercase tracking-widest mr-1">Направление:</span>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold"
              style={{ border: "1px solid rgba(96,165,250,0.6)", background: "rgba(30,90,200,0.25)", color: "#bfdbfe" }}>
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: "#60a5fa" }} />Джиу-джитсу
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold"
              style={{ border: "1px solid rgba(251,191,36,0.6)", background: "rgba(140,70,5,0.35)", color: "#fde68a" }}>
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: "#fbbf24" }} />Бокс
            </div>
            <span className="mx-1 text-white/10">|</span>
            <span className="text-gray-500 text-xs uppercase tracking-widest mr-1">Формат:</span>
            <span className="text-xs font-black px-2.5 py-1 rounded-md border border-white/50 bg-white/5 text-white">Gi</span>
            <span className="text-xs font-black px-2.5 py-1 rounded-md border border-white/50 bg-white/5 text-white">No-Gi</span>
            <span className="text-xs font-black px-2.5 py-1 rounded-md border border-white/50 bg-white/5 text-white">Kids</span>
          </div>

          <ScheduleBoard schedule={schedule} />

          {/* CTA */}
          <div className="mt-14 text-center">
            <p className="text-gray-400 mb-5 text-base">Не нашли подходящее время? Напишите нам — подберём удобный вариант</p>
            <a
              href={`https://t.me/GSAcademy59?text=${encodeURIComponent('Здравствуйте! Хочу записаться на тренировку, помогите выбрать время')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black py-3.5 px-10 rounded-md text-base hover:opacity-90 transition-all hover:scale-105 shadow-2xl shadow-blue-500/30"
            >
              Записаться на тренировку
            </a>
          </div>
        </div>
      </div>
      <BreadcrumbsJsonLd name="Расписание" path="/schedule" />
    </>
  );
}
