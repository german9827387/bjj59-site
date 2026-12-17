"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Phone, User, ArrowRight, CheckCircle2, Loader2, Lock, PlayCircle } from "lucide-react";
import { persistUtm, formatPhone, isValidPhone, postLead, reachGoal, reachLeadGoal, reachGoalOnce } from "@/lib/lead-utils";
import { INTRO_TOPICS, INTRO_VIDEOS } from "@/lib/programma";
import ConsentCheckbox from "./ConsentCheckbox";
import { LandingCtaButton } from "./LandingPage";

/**
 * Отметка «форму вводных видео уже отправляли» — видео открыты при возврате.
 * Значение — город из формы ("perm" | "other"); старое значение "1" осталось
 * от версии, где заявку слали всем городам, и читается как "perm".
 */
const UNLOCK_KEY = "bjj59_belt_intro_unlocked";
const UNLOCK_EVENT = "bjj59:belt-intro-unlocked";
/** Предзаполнить телефон в форме полного курса тем, что ввели в форме видео. */
const COURSE_PREFILL_EVENT = "bjj59:belt-course-prefill";
const COURSE_ANCHOR = "full-course";

type City = "perm" | "other";

// Отметка читается через useSyncExternalStore: на сервере видео закрыты,
// в браузере сразу берётся значение из localStorage без лишнего рендера.
function subscribeUnlock(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(UNLOCK_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(UNLOCK_EVENT, cb);
  };
}

function readUnlock(): City | null {
  try {
    const v = localStorage.getItem(UNLOCK_KEY);
    if (v === "other") return "other";
    if (v === "perm" || v === "1") return "perm";
    return null;
  } catch {
    return null; // localStorage недоступен (приватный режим) — покажем форму
  }
}

type Variant = "intro" | "course";

const VARIANT = {
  intro: {
    magnet: "belt_intro",
    goal: "belt_magnet_submit",
    /** Не Пермь: заявку не шлём (пробное занятие ему не предложить), только цель. */
    goalOther: "belt_magnet_unlock_other",
    source: "Дорога к синему поясу — вводные видео",
    button: "Открыть видео",
    consentId: "consent-belt-intro",
  },
  course: {
    magnet: "belt_course",
    goal: "belt_course_request",
    goalOther: null,
    source: "Дорога к синему поясу — полный курс",
    button: "Оставить заявку",
    consentId: "consent-belt-course",
  },
} as const;

function LeadFields({ variant, onDone }: { variant: Variant; onDone: (r: { city: City; phone: string }) => void }) {
  const cfg = VARIANT[variant];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState<City | "">("");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    persistUtm();
  }, []);

  // Форма полного курса берёт телефон из формы видео, если своё поле ещё пустое.
  useEffect(() => {
    if (variant !== "course") return;
    const onPrefill = (e: Event) => {
      const p = (e as CustomEvent<string>).detail;
      if (typeof p === "string" && p) setPhone((cur) => cur || p);
    };
    window.addEventListener(COURSE_PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(COURSE_PREFILL_EVENT, onPrefill);
  }, [variant]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!isValidPhone(phone)) return setError("Введите номер полностью");
    if (!city) return setError("Выберите, где вы тренируетесь");
    if (!agreed) return setError("Подтвердите согласие на обработку персональных данных");
    // Вводные видео не из Перми: на пробное не пригласить, администратору звонить
    // некому — заявку не шлём, только открываем видео и считаем цель (не lead_submit).
    if (city === "other" && cfg.goalOther) {
      setError("");
      reachGoal(cfg.goalOther);
      onDone({ city, phone });
      return;
    }
    setLoading(true);
    setError("");
    const res = await postLead({ name, phone, source: cfg.source, magnet: cfg.magnet, city });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    reachLeadGoal(cfg.goal);
    onDone({ city, phone });
  };

  const input =
    "ym-disable-keys ym-hide-content w-full bg-white/[0.04] border border-white/[0.10] hover:border-blue-500/30 focus:border-blue-500/60 text-white placeholder-gray-600 rounded-xl py-3.5 pl-10 pr-4 outline-none transition-colors text-sm";

  return (
    <form onSubmit={submit} className="space-y-4" data-testid={`belt-form-${variant}`}>
      <div>
        <label className="block text-gray-400 text-sm mb-2">Телефон</label>
        <div className="relative">
          <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="tel"
            value={phone}
            onChange={(e) => {
              reachGoalOnce("form_start");
              setPhone(formatPhone(e.target.value));
              setError("");
            }}
            placeholder="+7 (000) 000-00-00"
            className={input}
          />
        </div>
      </div>
      <div>
        <label className="block text-gray-400 text-sm mb-2">
          Имя <span className="text-gray-600">— необязательно</span>
        </label>
        <div className="relative">
          <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder="Иван"
            className={input}
          />
        </div>
      </div>
      <fieldset>
        <legend className="block text-gray-400 text-sm mb-2">Где тренируетесь?</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {(
            [
              ["perm", "В Перми / в Пермском крае"],
              ["other", "В другом городе"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={`cursor-pointer rounded-xl border px-4 py-3 text-sm transition-colors ${
                city === value ? "border-blue-500/60 bg-blue-500/10 text-white" : "border-white/[0.10] bg-white/[0.02] text-gray-400 hover:border-blue-500/30"
              }`}
            >
              <input
                type="radio"
                name={`city-${variant}`}
                value={value}
                checked={city === value}
                onChange={() => {
                  setCity(value);
                  setError("");
                }}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <ConsentCheckbox
        id={cfg.consentId}
        checked={agreed}
        onChange={(v) => {
          setAgreed(v);
          setError("");
        }}
      />
      {error && <p className="text-red-400 text-xs">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black py-4 px-8 rounded-xl text-base flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-blue-500/20 disabled:opacity-60"
      >
        {loading ? (
          <Loader2 size={18} className="animate-spin" />
        ) : (
          <>
            {cfg.button}
            <ArrowRight size={18} />
          </>
        )}
      </button>
    </form>
  );
}

/** Блок «Бесплатные вводные видео»: видео скрыты до заявки. */
export function BeltIntroVideos() {
  const stored = useSyncExternalStore(subscribeUnlock, readUnlock, () => null);
  // Если localStorage недоступен, видео откроются хотя бы в этот визит.
  const [just, setJust] = useState<{ city: City; phone: string } | null>(null);
  const city = just?.city ?? stored;
  const unlocked = city !== null;

  const unlock = (r: { city: City; phone: string }) => {
    setJust(r);
    try {
      localStorage.setItem(UNLOCK_KEY, r.city);
      window.dispatchEvent(new Event(UNLOCK_EVENT));
    } catch {
      // без памяти видео откроются только в этот визит
    }
  };

  return (
    <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-start">
      <div>
        <ul className="space-y-3" data-testid="belt-intro-topics">
          {INTRO_TOPICS.map((t) => (
            <li key={t} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-gray-300">
              {unlocked ? <PlayCircle size={18} className="text-blue-400 shrink-0" /> : <Lock size={16} className="text-gray-500 shrink-0" />}
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative rounded-3xl bg-white/[0.03] border border-white/[0.08] p-6 sm:p-8">
        {unlocked ? (
          <div data-testid="belt-intro-unlocked">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 size={28} className="text-blue-400 shrink-0" />
              <h3 className="text-white font-black text-xl">{INTRO_VIDEOS.length > 0 ? "Видео открыты" : "Заявка принята"}</h3>
            </div>
            {INTRO_VIDEOS.length > 0 ? (
              <div className="space-y-5">
                {INTRO_VIDEOS.map((v) => (
                  <div key={v.slug} data-testid="belt-intro-video">
                    <div className="aspect-video rounded-xl overflow-hidden bg-black">
                      {/* Без автозапуска и предзагрузки: пять роликов по ~7 МБ
                          не должны качаться, пока человек не нажал «играть». */}
                      <video
                        src={`/video/belt/${v.slug}.mp4`}
                        poster={`/video/belt/${v.slug}.jpg`}
                        controls
                        preload="none"
                        playsInline
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="text-gray-300 text-sm mt-2">
                      {v.title} <span className="text-gray-500">· {v.duration}</span>
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-300 text-sm leading-relaxed">
                Спасибо! Подборку вводных видео пришлём на ваш номер в Telegram или MAX в рабочее время.
              </p>
            )}
          </div>
        ) : (
          <>
            <h3 className="text-white font-black text-xl mb-1">Откройте вводные видео</h3>
            <p className="text-gray-400 text-sm mb-6">Оставьте телефон — видео откроются сразу на этой странице.</p>
            <LeadFields variant="intro" onDone={unlock} />
          </>
        )}
      </div>

      {city === "other" && (
        <div className="lg:col-span-2 rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-transparent p-6 sm:p-8 text-center" data-testid="belt-course-cta">
          <h3 className="text-white font-black text-2xl mb-2">Хотите все этапы?</h3>
          <p className="text-gray-400 text-sm mb-6 max-w-xl mx-auto">
            Полный курс «Дорога к синему поясу» — в кимоно и без. Оставьте заявку — расскажем, как получить доступ.
          </p>
          <a
            href={`#${COURSE_ANCHOR}`}
            onClick={() => {
              if (just?.phone) window.dispatchEvent(new CustomEvent(COURSE_PREFILL_EVENT, { detail: just.phone }));
            }}
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black py-4 px-8 rounded-xl text-base hover:opacity-90 transition-all shadow-lg shadow-blue-500/20"
          >
            Оставить заявку на полный курс
            <ArrowRight size={18} />
          </a>
        </div>
      )}

      {city === "perm" && (
        <div className="lg:col-span-2 rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-transparent p-6 sm:p-8 text-center" data-testid="belt-partner-cta">
          <h3 className="text-white font-black text-2xl mb-2">Отработать с партнёром — первое занятие бесплатно</h3>
          <p className="text-gray-400 text-sm mb-6 max-w-xl mx-auto">
            Видео показывает движение, а партнёр и тренер на ковре — как оно работает в живом контакте.
          </p>
          <LandingCtaButton source="Дорога к синему поясу — после вводных видео">Записаться на бесплатное занятие</LandingCtaButton>
          <p className="text-gray-500 text-sm mt-6">
            Все этапы с видео — в полном курсе.{" "}
            <a
              href={`#${COURSE_ANCHOR}`}
              data-testid="belt-course-link"
              onClick={() => {
                if (just?.phone) window.dispatchEvent(new CustomEvent(COURSE_PREFILL_EVENT, { detail: just.phone }));
              }}
              className="text-blue-400 font-semibold hover:underline"
            >
              Полный курс «Дорога к синему поясу» →
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

/** Заявка на полный курс «Дорога к синему поясу» с видео: только пометка интереса. */
export function BeltCourseRequest() {
  const [sent, setSent] = useState(false);
  return (
    <div className="max-w-xl mx-auto relative rounded-3xl bg-white/[0.03] border border-white/[0.08] p-6 sm:p-8">
      {sent ? (
        <div className="text-center py-6" data-testid="belt-course-sent">
          <CheckCircle2 size={36} className="text-blue-400 mx-auto mb-4" />
          <h3 className="text-white font-black text-xl mb-2">Заявка принята</h3>
          <p className="text-gray-400 text-sm">В рабочее время свяжемся и расскажем, как получить доступ к курсу.</p>
        </div>
      ) : (
        <LeadFields variant="course" onDone={() => setSent(true)} />
      )}
    </div>
  );
}
