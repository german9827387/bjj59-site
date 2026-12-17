"use client";

import { useState } from "react";
import { CalendarDays, Check } from "lucide-react";
import { PROGRAM, TRACK_LABEL, type Track } from "@/lib/programma";

const ACCENT = "#3b82f6";

/** Переключатель «В кимоно / Без кимоно» — общий для программы и дороги к поясу. */
export function TrackSwitch({ track, onChange }: { track: Track; onChange: (t: Track) => void }) {
  return (
    <div role="tablist" aria-label="Форма тренировок" className="inline-flex rounded-xl border border-white/[0.08] bg-white/[0.03] p-1">
      {(Object.keys(TRACK_LABEL) as Track[]).map((t) => (
        <button
          key={t}
          role="tab"
          aria-selected={track === t}
          onClick={() => onChange(t)}
          className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-colors ${
            track === t ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white" : "text-gray-400 hover:text-white"
          }`}
        >
          {TRACK_LABEL[t]}
        </button>
      ))}
    </div>
  );
}

/**
 * Лента блоков годовой программы. Текущий блок вычисляет сервер (страница
 * перерисовывается раз в час), сюда приходят только его id по обеим формам.
 */
export default function ProgrammaTracks({ currentIds }: { currentIds: Record<Track, string> }) {
  const [track, setTrack] = useState<Track>("gi");
  const blocks = PROGRAM[track];
  const current = blocks.find((b) => b.id === currentIds[track]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-center mb-8">
        <TrackSwitch track={track} onChange={setTrack} />
      </div>

      {current && (
        <div
          data-testid="programma-now"
          className="relative rounded-3xl border border-blue-500/40 bg-gradient-to-br from-blue-500/15 to-blue-500/[0.03] p-6 sm:p-8 mb-10"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] mb-2" style={{ color: ACCENT }}>
            Сейчас в академии · {current.monthLabel}
          </p>
          <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">{current.title}</h3>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">{current.description}</p>
          <ul className="flex flex-wrap gap-2">
            {current.topics.map((t) => (
              <li key={t} className="text-xs font-semibold text-blue-200 bg-blue-500/15 border border-blue-500/25 rounded-full px-3 py-1">
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ol className="relative border-l border-white/[0.08] ml-3 space-y-5">
        {blocks.map((b) => {
          const isNow = b.id === current?.id;
          return (
            <li key={b.id} className="pl-6 relative">
              <span
                className={`absolute -left-[9px] top-5 w-4 h-4 rounded-full border-2 ${
                  isNow ? "bg-blue-500 border-blue-300" : "bg-[#0a0a0a] border-white/20"
                }`}
              />
              <div
                className={`rounded-2xl border p-5 transition-colors ${
                  isNow ? "border-blue-500/40 bg-blue-500/[0.06]" : "border-[#1a1a1a] bg-[#0d0d0d]"
                }`}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500">
                    <CalendarDays size={13} />
                    {b.monthLabel}
                  </span>
                  {isNow && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-300 bg-blue-500/20 rounded-full px-2.5 py-0.5">
                      идёт сейчас
                    </span>
                  )}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{b.title}</h3>
                <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1">
                  {b.topics.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-gray-400 text-sm">
                      <Check size={14} className="mt-0.5 shrink-0" style={{ color: ACCENT }} />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
