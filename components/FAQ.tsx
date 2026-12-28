"use client";

import { useState } from "react";
import Reveal from "./Reveal";

// Блок вопросов главной: общие и «взрослые» вопросы без повторов.
const faqs = [
  {
    q: "Нужен ли опыт или физическая подготовка?",
    a: "Нет. Большинство наших учеников начинали с нуля, физическая форма приходит с тренировками. Тренер подберёт группу под ваш уровень и подскажет облегчённый вариант упражнения, если пока тяжело.",
    tag: "Новичкам",
  },
  {
    q: "Я взрослый — не поздно ли начинать?",
    a: "Не поздно. У нас тренируются люди от 18 до 50+ лет — для здоровья, формы и уверенности в себе, а не только ради турниров. Группу подберём под ваш возраст и уровень, темп нагрузки тренер подстроит под вас.",
    tag: "Взрослым",
  },
  {
    q: "Мой ребёнок маленький (3–5 лет) — не рано ли?",
    a: "Нет, в этом возрасте как раз самое время. У малышей занятия проходят в игровой форме: гимнастика, координация, базовые движения. Никакого контактного спарринга — только развитие и удовольствие.",
    tag: "Детям",
  },
  {
    q: "Как проходит первое занятие?",
    a: "Первое занятие бесплатное. Вы знакомитесь с тренером, он показывает базовые движения и смотрит, какая группа подойдёт. Нагрузку даём посильную: если устали — можно сделать паузу, это нормально.",
    tag: "Первый раз",
  },
  {
    q: "Насколько это безопасно?",
    a: "Новичка не ставят сразу в жёсткие схватки: сначала техника и умение безопасно падать, нагрузка растёт постепенно. Тренеры с педагогическим образованием контролируют каждое занятие. Расскажите тренеру о старых травмах, а при хронических заболеваниях сначала посоветуйтесь с врачом.",
    tag: "Безопасность",
  },
  {
    q: "Что взять с собой на первую тренировку?",
    a: "Спортивную одежду, воду и сменную обувь — тапочки или сланцы, чтобы дойти от гардероба до раздевалки и зала. Экипировку на первое занятие мы предоставляем бесплатно. Дальше — только если захотите купить своё.",
    tag: "Первый раз",
  },
  {
    q: "Есть ли индивидуальные тренировки?",
    a: "Да, по любому направлению — джиу-джитсу, борьба, бокс, ММА. Разовое занятие один на один — 2000 ₽, блок из 10 занятий — 16 000 ₽, это 1600 ₽ за тренировку. Можно заниматься вдвоём с другом или супругом: сплит на 10 занятий выходит 900 ₽ с человека. Тренеры работают по всем направлениям, удобное время подберём при записи.",
    tag: "Персонально",
  },
  {
    q: "Что включает семейный абонемент?",
    a: "Семейный абонемент — это папа (или мама) + ребёнок по специальной цене. Каждый занимается в своей группе, но в одном зале. Удобно, выгодно, и папа наконец-то в форме.",
    tag: "Семьям",
  },
];

/**
 * Вопросы взрослых новичков 30+/40+ — блок на /vzroslym.
 *
 * Тексты без фактов о клубе, которых нет в data/*.json: ни цифр, ни регалий.
 * Опора только на то, что уже обещано на сайте (бесплатное первое занятие,
 * экипировка на месте, группа под возраст и уровень — data/pricing.json и
 * data/settings.json); остальное — общие формулировки.
 */
const adultFaqs = [
  {
    q: "Мне 40, не поздно начать?",
    a: "Не поздно. Единоборствами начинают заниматься и в 30, и в 40, и позже — для здоровья, формы и уверенности в себе, а не ради турниров. Группу подберём под ваш возраст и уровень, темп нагрузки тренер подстроит под вас.",
    tag: "30+ / 40+",
  },
  {
    q: "Как проходит первое занятие?",
    a: "Первое занятие бесплатное. Вы знакомитесь с тренером, он показывает базовые движения и смотрит, какая группа подойдёт. Нагрузку даём посильную: если устали — можно сделать паузу, это нормально.",
    tag: "Первый раз",
  },
  {
    q: "Как берегут от травм?",
    a: "Новичка не ставят сразу в жёсткие схватки: сначала техника и умение безопасно падать, нагрузка растёт постепенно. Перед тренировкой расскажите тренеру о старых травмах и ограничениях — он подберёт упражнения. При хронических заболеваниях сначала посоветуйтесь с врачом.",
    tag: "Безопасность",
  },
  {
    q: "Что взять с собой?",
    a: "Удобную спортивную одежду, воду и сменную обувь — тапочки или сланцы, чтобы дойти от гардероба до раздевалки и зала. Экипировку на первое занятие дадим на месте — покупать заранее ничего не нужно.",
    tag: "Первый раз",
  },
  {
    q: "Нужна ли физподготовка?",
    a: "Нет. Физическая форма приходит с тренировками, а не нужна до них. Начнёте в своём темпе, а тренер подскажет облегчённый вариант упражнения, если пока тяжело.",
    tag: "Новичкам",
  },
];

type FaqVariant = "general" | "adults";

const TAG_COLORS: Record<string, string> = {
  "Новичкам":    "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Детям":       "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Безопасность":"bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Взрослым":    "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Первый раз":  "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Семьям":      "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Персонально": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "30+ / 40+":   "bg-blue-500/10 text-blue-400 border-blue-500/20",
};

/**
 * Один компонент на два блока вопросов: вёрстка аккордеона общая.
 *
 * Разметку FAQPage выводит только общий блок (главная), в неё входят ровно
 * видимые в нём вопросы. На /vzroslym блок идёт без разметки.
 */
export default function FAQ({ variant = "general" }: { variant?: FaqVariant }) {
  const [open, setOpen] = useState<number | null>(null);
  const items = variant === "adults" ? adultFaqs : faqs;
  const isAdults = variant === "adults";

  return (
    <section className="relative py-20 lg:py-28 bg-[#0d1525] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(59,130,246,0.08),transparent)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_80%_80%,rgba(6,182,212,0.05),transparent)] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="text-center mb-14">
            <span className="inline-block text-[#3B82F6] text-xs font-semibold uppercase tracking-widest border border-blue-500/20 bg-blue-500/5 rounded-md px-4 py-1.5 mb-4">
              {isAdults ? "Для взрослых новичков 30+ / 40+" : "Отвечаем честно"}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white mt-2">
              {isAdults ? "Начать во взрослом возрасте" : "Частые"}{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">
                {isAdults ? "— нормально" : "вопросы"}
              </span>
            </h2>
            <p className="text-gray-400 mt-4 max-w-lg mx-auto">
              {isAdults
                ? "Что обычно спрашивают те, кто приходит на ковёр впервые после\u00a030"
                : "Не нашли ответ? Напишите в Telegram — ответим за несколько минут"}
            </p>
          </div>
        </Reveal>

        {/* Two-column grid on desktop */}
        <div className="border-t border-white/[0.07] sm:border-0 grid sm:grid-cols-2 sm:gap-3">
          {items.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 40}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`w-full text-left rounded-none sm:rounded-2xl border-b sm:border transition-all duration-200 ${
                    isOpen
                      ? "sm:border-blue-500/40 border-white/[0.07] bg-gradient-to-br from-blue-500/10 to-blue-500/[0.03]"
                      : "border-white/[0.07] bg-white/[0.02] hover:border-blue-500/25 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="p-5">
                    {/* Tag */}
                    <span className={`inline-block text-[10px] font-bold uppercase tracking-widest border rounded-md px-2.5 py-0.5 mb-3 ${TAG_COLORS[faq.tag]}`}>
                      {faq.tag}
                    </span>

                    {/* Question row */}
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-white font-semibold text-sm leading-snug">
                        {faq.q}
                      </p>
                      <span className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 transition-all duration-200 ${
                        isOpen ? "bg-blue-500/20 text-blue-400" : "bg-white/[0.06] text-gray-500"
                      }`}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d={isOpen ? "M2 5h6" : "M5 2v6M2 5h6"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </span>
                    </div>

                    {/* Answer */}
                    <div className={`overflow-hidden transition-all duration-200 ${
                      isOpen ? "max-h-96 mt-3 opacity-100" : "max-h-0 opacity-0"
                    }`}>
                      <div className="h-px bg-white/[0.06] mb-3" />
                      <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
      {!isAdults && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map((faq) => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a,
              },
            })),
          }),
        }}
      />
      )}
    </section>
  );
}
