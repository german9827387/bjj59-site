"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Reveal from "./Reveal";
import LeadModal from "./LeadModal";

/**
 * Общие блоки посадочных страниц под поисковые запросы (/deti, /vzroslym,
 * /personalnye-trenirovki). Вёрстка повторяет страницы направлений
 * (DirectionPage): тот же тёмный фон, синий акцент, те же отступы.
 */

const ACCENT = "#3b82f6";

export const LANDING_LINKS = [
  { href: "/deti", label: "Единоборства для детей в Перми" },
  { href: "/vzroslym", label: "Единоборства для взрослых с нуля" },
  { href: "/personalnye-trenirovki", label: "Персональные тренировки" },
  { href: "/dlya-zhenshchin", label: "Единоборства для девушек и женщин" },
  { href: "/ceny", label: "Цены на тренировки" },
  { href: "/programma", label: "Программа БЖЖ на год" },
  { href: "/sinij-poyas", label: "Дорога к синему поясу в БЖЖ" },
  { href: "/nalogovyj-vychet", label: "Налоговый вычет за тренировки" },
] as const;

interface HeroProps {
  /** Содержимое H1 без «в Перми»: оно добавляется отдельной строкой, как на страницах направлений. */
  title: string;
  tagline: string;
  text: string;
  bullets: string[];
  /** Метка формы в уведомлении о заявке, например «Дети (посадочная)». */
  source: string;
  ctaLabel?: string;
  image: string;
}

export function LandingHero({ title, tagline, text, bullets, source, ctaLabel = "Записаться на бесплатное занятие →", image }: HeroProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <section className="relative min-h-[88vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#0a0a0a]" />
        <div className="absolute inset-0 lg:hidden">
          <Image src={image} alt={`${title} в Перми — GS academy`} fill className="object-cover opacity-35" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/55 to-[#0a0a0a]" />
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-[55%] hidden lg:block">
          <Image src={image} alt={`${title} в Перми — GS academy`} fill className="object-cover" sizes="55vw" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/40" />
        </div>
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[140px] opacity-[0.07] pointer-events-none"
          style={{ background: ACCENT }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="hero-fade mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm group">
              <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
              На главную
            </Link>
          </div>

          <div className="max-w-xl lg:max-w-2xl">
            <h1
              className="hero-slide text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 leading-[1] tracking-tight"
              style={{ animationDelay: "0.1s" }}
            >
              {title}{" "}
              <span className="block text-3xl sm:text-4xl lg:text-5xl text-gray-400 font-bold mt-2">в Перми</span>
            </h1>
            <p className="hero-fade text-[11px] font-bold uppercase tracking-[0.25em] mb-6" style={{ color: ACCENT, animationDelay: "0.2s" }}>
              {tagline}
            </p>
            <p className="hero-fade text-gray-300 text-base sm:text-lg leading-relaxed mb-6 max-w-lg" style={{ animationDelay: "0.3s" }}>
              {text}
            </p>
            <ul className="hero-fade space-y-2 mb-9" style={{ animationDelay: "0.35s" }}>
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-gray-300 text-sm">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: `${ACCENT}20` }}>
                    <Check size={11} style={{ color: ACCENT }} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <button
              onClick={() => setOpen(true)}
              data-testid="landing-cta"
              className="hero-fade inline-block font-black py-4 px-8 sm:px-10 rounded-md text-base hover:opacity-90 transition-all hover:scale-[1.03] text-white shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT}bb)`,
                boxShadow: `0 8px 32px ${ACCENT}40`,
                animationDelay: "0.4s",
              }}
            >
              {ctaLabel}
            </button>
          </div>
        </div>
      </section>
      <LeadModal isOpen={open} onClose={() => setOpen(false)} source={source} />
    </>
  );
}

/** Секция с подписью, H2 и телом; фон чередуется по параметру tone. */
export function LandingSection({
  eyebrow,
  title,
  accentWord,
  lead,
  tone = "dark",
  id,
  children,
}: {
  eyebrow: string;
  title: string;
  accentWord?: string;
  lead?: string;
  tone?: "dark" | "navy";
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`py-16 lg:py-24 ${tone === "navy" ? "bg-[#0d1525]" : "bg-[#0a0a0a]"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: ACCENT }}>
              {eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mt-2">
              {title}{" "}
              {accentWord && (
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">{accentWord}</span>
              )}
            </h2>
            {lead && <p className="text-gray-400 mt-4 leading-relaxed">{lead}</p>}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/** Карточки с номером: 3–4 штуки в ряд. */
export function InfoCards({ items }: { items: { title: string; desc: string; meta?: string }[] }) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {items.map((it, i) => (
        <Reveal
          key={it.title}
          delay={i * 80}
          className="relative bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6 hover:border-blue-500/30 transition-colors"
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center mb-4 text-sm font-black"
            style={{ background: `${ACCENT}15`, color: ACCENT }}
          >
            {String(i + 1).padStart(2, "0")}
          </div>
          <h3 className="text-white font-bold mb-2 text-base">{it.title}</h3>
          {it.meta && <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: ACCENT }}>{it.meta}</p>}
          <p className="text-gray-400 text-sm leading-relaxed">{it.desc}</p>
        </Reveal>
      ))}
    </div>
  );
}

/** Префикс маркера-заглушки: ответ ещё не дал владелец. Такие вопросы не попадают в JSON-LD. */
export const OWNER_ANSWER_MARK = "[[ОТВЕТ ВЛАДЕЛЬЦА";

/** Аккордеон вопросов с разметкой FAQPage (один экземпляр на страницу). */
export function LandingFaq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-3">
        {items.map((f, i) => {
          const isOpen = open === i;
          return (
            <button
              key={f.q}
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className={`w-full text-left rounded-2xl border p-5 transition-all duration-200 ${
                isOpen ? "border-blue-500/40 bg-gradient-to-br from-blue-500/10 to-blue-500/[0.03]" : "border-white/[0.07] bg-white/[0.02] hover:border-blue-500/25"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-white font-semibold text-sm leading-snug">{f.q}</span>
                <span className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${isOpen ? "bg-blue-500/20 text-blue-400" : "bg-white/[0.06] text-gray-500"}`}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d={isOpen ? "M2 5h6" : "M5 2v6M2 5h6"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
              </div>
              {/* Ответ остаётся в разметке и в свёрнутом виде — как в общем FAQ. */}
              <div className={`overflow-hidden transition-all duration-200 ${isOpen ? "max-h-64 mt-3 opacity-100" : "max-h-0 opacity-0"}`}>
                <p className="text-gray-400 text-sm leading-relaxed pt-3 border-t border-white/[0.06]">{f.a}</p>
              </div>
            </button>
          );
        })}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.filter((f) => !f.a.includes(OWNER_ANSWER_MARK)).map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </>
  );
}

/** Перелинковка: другие посадочные и направления. */
export function LandingLinks({ current }: { current: string }) {
  const links = [
    ...LANDING_LINKS.filter((l) => l.href !== current),
    { href: "/schedule", label: "Расписание тренировок" },
    { href: "/bjj", label: "Бразильское джиу-джитсу" },
    { href: "/boxing", label: "Бокс" },
  ];
  return (
    <section className="py-14 bg-[#0a0a0a] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">Смотрите также</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="group flex items-center justify-between gap-3 bg-[#0d0d0d] border border-[#1a1a1a] hover:border-white/20 rounded-xl px-5 py-4 text-gray-200 hover:text-white transition-colors"
              >
                <span className="font-semibold text-sm">{l.label}</span>
                <ArrowRight size={15} className="shrink-0 text-gray-500 group-hover:translate-x-1 transition-transform" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Кнопка записи посреди страницы (отдельное окно заявки со своим source). */
export function LandingCtaButton({ source, children }: { source: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3.5 px-8 rounded-md text-sm hover:opacity-90 transition-opacity"
      >
        {children}
      </button>
      <LeadModal isOpen={open} onClose={() => setOpen(false)} source={source} />
    </>
  );
}

/**
 * Компактный блок записи для середины длинной посадочной: одна строка текста
 * и кнопка, открывающая то же окно заявки (LeadModal) со своим source.
 */
export function LandingMidCta({
  source,
  title = "Записаться на бесплатное занятие",
  text = "Подберём группу и время — первое занятие бесплатно.",
}: {
  source: string;
  title?: string;
  text?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-[#0a0a0a] px-4 sm:px-6 lg:px-8 py-6" data-testid="landing-mid-cta">
      <div className="max-w-4xl mx-auto rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-500/10 to-cyan-500/[0.04] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between text-center sm:text-left">
        <div>
          <p className="text-white font-bold text-base">{title}</p>
          <p className="text-gray-400 text-sm mt-1">{text}</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="shrink-0 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-3.5 px-8 rounded-md text-sm hover:opacity-90 transition-opacity"
        >
          Записаться бесплатно
        </button>
      </div>
      <LeadModal isOpen={open} onClose={() => setOpen(false)} source={source} />
    </div>
  );
}
