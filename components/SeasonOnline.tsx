"use client";

import { useEffect, useState } from "react";
import { Phone, User, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { persistUtm, formatPhone, isValidPhone, postLead, reachLeadGoal, reachGoalOnce } from "@/lib/lead-utils";
import ConsentCheckbox from "./ConsentCheckbox";

/**
 * «Сезон онлайн» — заявка на занятия по программе академии из другого города.
 *
 * Сейчас это только проверка спроса: без цены и оплаты. Ответ на вопрос
 * формы уходит в существующее поле `note`, пометка в Telegram ставится по
 * magnet="season" (lib/lead-message.ts, markerLines).
 */

const SOURCE = "Программа на год — Сезон онлайн";

/** Варианты ответа «Как будете заниматься?»: значение — текст в заявке. */
const MODES = ["Сам / с партнёром", "Я тренер секции — нужна программа для зала"] as const;
type Mode = (typeof MODES)[number];

export function SeasonForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState<Mode | "">("");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    persistUtm();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!isValidPhone(phone)) return setError("Введите номер полностью");
    if (!mode) return setError("Выберите, как будете заниматься");
    if (!agreed) return setError("Подтвердите согласие на обработку персональных данных");
    setLoading(true);
    setError("");
    const res = await postLead({ name, phone, source: SOURCE, magnet: "season", note: `Как будет заниматься: ${mode}` });
    setLoading(false);
    if (!res.ok) return setError(res.error);
    reachLeadGoal("season_request");
    setSent(true);
  };

  const input =
    "ym-disable-keys ym-hide-content w-full bg-white/[0.04] border border-white/[0.10] hover:border-blue-500/30 focus:border-blue-500/60 text-white placeholder-gray-600 rounded-xl py-3.5 pl-10 pr-4 outline-none transition-colors text-sm";

  return (
    <div id="sezon-forma" className="max-w-xl mx-auto relative rounded-3xl bg-white/[0.03] border border-white/[0.08] p-6 sm:p-8 scroll-mt-24">
      {sent ? (
        <div className="text-center py-6" data-testid="season-sent">
          <CheckCircle2 size={36} className="text-blue-400 mx-auto mb-4" />
          <h3 className="text-white font-black text-xl mb-2">Заявка принята</h3>
          <p className="text-gray-400 text-sm">В рабочее время свяжемся и расскажем, как присоединиться.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4" data-testid="season-form">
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
            <legend className="block text-gray-400 text-sm mb-2">Как будете заниматься?</legend>
            <div className="grid grid-cols-1 gap-2">
              {MODES.map((value) => (
                <label
                  key={value}
                  className={`cursor-pointer rounded-xl border px-4 py-3 text-sm transition-colors ${
                    mode === value
                      ? "border-blue-500/60 bg-blue-500/10 text-white"
                      : "border-white/[0.10] bg-white/[0.02] text-gray-400 hover:border-blue-500/30"
                  }`}
                >
                  <input
                    type="radio"
                    name="season-mode"
                    value={value}
                    checked={mode === value}
                    onChange={() => {
                      setMode(value);
                      setError("");
                    }}
                    className="sr-only"
                  />
                  {value}
                </label>
              ))}
            </div>
          </fieldset>
          <ConsentCheckbox
            id="consent-season"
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
                Оставить заявку
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
