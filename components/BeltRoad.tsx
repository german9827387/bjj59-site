"use client";

import { useState } from "react";
import { Square } from "lucide-react";
import { BELT_ROAD, type Track } from "@/lib/programma";
import { plural } from "@/lib/lead-utils";
import { TrackSwitch } from "./ProgrammaTracks";

/** Чек-лист «Дороги к синему поясу»: этапы 1–12 с техниками, без видео. */
export default function BeltRoad() {
  const [track, setTrack] = useState<Track>("gi");
  const stages = BELT_ROAD[track];
  const total = stages.reduce((n, s) => n + s.techniques.length, 0);

  return (
    <div>
      <div className="flex flex-col items-center gap-3 mb-8">
        <TrackSwitch track={track} onChange={setTrack} />
        <p className="text-gray-500 text-sm">
          {stages.length} этапов · {total} {plural(total, "техника", "техники", "техник")}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" data-testid="belt-stages">
        {stages.map((s) => (
          <div key={`${track}-${s.stage}`} className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6">
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black bg-blue-500/15 text-blue-400">
                {String(s.stage).padStart(2, "0")}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                {s.techniques.length} {plural(s.techniques.length, "техника", "техники", "техник")}
              </span>
            </div>
            <h3 className="text-white font-bold text-base mb-3">
              Этап {s.stage}: {s.title}
            </h3>
            <ul className="space-y-1.5">
              {s.techniques.map((t) => (
                <li key={t} className="flex items-start gap-2 text-gray-400 text-sm leading-snug">
                  <Square size={14} className="mt-0.5 shrink-0 text-gray-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
