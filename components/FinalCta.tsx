"use client";

import { useState } from "react";
import Image from "next/image";
import { Phone } from "lucide-react";
import settingsJson from "@/data/settings.json";
import LeadModal from "./LeadModal";
import Reveal from "./Reveal";
import { TG_URL, MAX_URL } from "@/lib/contacts";
import { statTarget } from "@/lib/academy";

const { hero, contacts, finalCta } = settingsJson;

// Строка доверия: статистика первого экрана без парковки (она там, у карты и
// кнопки), награда — вторым элементом. Награда лежит вне hero: админка
// пересобирает hero по фиксированным ключам.
const trustStats = hero.stats.filter((s) => !/парков/i.test(s.label));
trustStats.splice(1, 0, finalCta.awards);

const linkCls =
  "flex items-center justify-center gap-2 text-[#DCE5F0] hover:text-white text-sm font-medium py-2.5 px-4 rounded-md border border-[rgba(148,178,222,0.22)] hover:border-[rgba(148,178,222,0.4)] hover:bg-white/[0.06] transition-all";

/**
 * Финальный оффер между новостями и подвалом: последняя точка, где человек,
 * дочитавший страницу, получает кнопку записи. Тексты — из настроек первого
 * экрана, чтобы оффер правился в одном месте.
 */
export default function FinalCta({ source = "Оффер перед подвалом" }: { source?: string } = {}) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#0a0a0a] md:min-h-[90vh] flex items-center py-16 sm:py-20">
      {/* Фон: фото зала, сильно затемнённое, плюс синее свечение */}
      <div className="absolute inset-0">
        <Image
          src="/gym1.jpg"
          alt=""
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover"
          style={{ filter: "brightness(0.4) saturate(0.7)" }}
        />
        <div className="absolute inset-0 bg-[#0a0a0a]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(37,99,235,0.28),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_35%_at_80%_90%,rgba(6,182,212,0.14),transparent)]" />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0a0a0a] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <Reveal>
          <span className="text-blue-400 text-xs font-semibold uppercase tracking-[0.2em]">
            Начните с бесплатного занятия
          </span>
          <h2 className="mt-4 text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight">
            Первое занятие —{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
              бесплатно
            </span>
          </h2>
          <p className="mt-5 text-[#C6D2E2] text-base sm:text-xl max-w-xl mx-auto">{hero.title3}</p>

          <ul className="mt-7 inline-flex flex-col sm:flex-row items-start sm:items-center gap-x-6 gap-y-2">
            {hero.offer.map((item) => (
              <li key={item} className="flex items-center gap-2 text-[#DCE5F0] font-medium text-sm sm:text-[15px]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 shrink-0" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <button
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-5 px-10 rounded-md text-base sm:text-lg hover:opacity-90 transition-all shadow-2xl shadow-blue-500/30"
            >
              {hero.ctaPrimary}
            </button>
          </div>

          <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5">
            <a href={TG_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-[#229ED9] shrink-0" aria-hidden="true">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
              Telegram
            </a>
            <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
              <span className="w-[18px] h-[18px] rounded-full bg-[#168ACD] flex items-center justify-center shrink-0">
                <span className="text-white text-[9px] font-bold leading-none">M</span>
              </span>
              MAX
            </a>
            <a href={contacts.phoneLink} className={linkCls}>
              <Phone size={16} className="text-blue-400 shrink-0" />
              {contacts.phone}
            </a>
          </div>

          <ul className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-x-3 gap-y-1 text-[#8A98AD] text-xs sm:text-[13px]">
            {trustStats.map((stat, i) => (
              <li key={stat.label} className="flex items-center gap-3">
                {i > 0 && <span className="hidden sm:inline text-[#2A3448]">·</span>}
                <span>
                  <span className="text-[#C6D2E2] font-semibold">{statTarget(stat)}{stat.suffix}</span>{" "}
                  <span>{stat.label.charAt(0).toLowerCase() + stat.label.slice(1)}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <LeadModal isOpen={modalOpen} onClose={() => setModalOpen(false)} source={source} />
    </section>
  );
}
