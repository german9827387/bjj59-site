"use client";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { useRef, useEffect, useState, useSyncExternalStore } from "react";
import LeadModal from "./LeadModal";
import { TG_HANDLE, MAX_URL } from "@/lib/contacts";
import settingsJson from "@/data/settings.json";

const { hero } = settingsJson;

function LazyFooterMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShow(true); observer.disconnect(); } },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="rounded-xl overflow-hidden border border-[#1e1e1e] aspect-video">
      {show ? (
        <iframe
          src="https://yandex.ru/map-widget/v1/?ll=56.29609%2C58.001796&z=17&pt=56.29609,58.001796,pm2rdm&l=map"
          width="100%" height="100%" frameBorder="0" allowFullScreen
          title="Карта GSAcademy" className="w-full h-full"
        />
      ) : (
        <div className="w-full h-full bg-[#0d0d0d]" style={{ minHeight: "180px" }} />
      )}
    </div>
  );
}

/*
  Путь `/maps/perm/` Яндекс отдавал 404 — города по слову в URL он не знает,
  ему нужен либо числовой id региона (50 — Пермский край), либо путь без
  города вовсе. Кнопка «Построить маршрут» из-за этого приводила человека
  на страницу ошибки. `rtt=auto` сразу выбирает маршрут на машине,
  пустая точка отправления перед `~` — «отсюда», её Яндекс берёт из геолокации.
*/
const ROUTE_URL =
  "https://yandex.ru/maps/50/perm/?mode=routes&rtext=~58.001796%2C56.29609&rtt=auto&z=16";

/**
 * Кнопка маршрута: на телефоне — в текущей вкладке, на десктопе — в новой.
 *
 * С `target="_blank"` на мобильном получалось так: браузер открывал пустую
 * вкладку, ссылку на Яндекс Карты перехватывало приложение Карт, а ненужная
 * вкладка тут же закрывалась — человека выбрасывало обратно на сайт, и
 * кнопка выглядела сломанной. В текущей вкладке любой исход оставляет его
 * у карты: приложение не перехватило — открылась веб-версия, перехватило —
 * назад по кнопке «Назад» браузера.
 *
 * `pointer: coarse` — палец, а не мышь.
 */
const COARSE = "(pointer: coarse)";
function subscribeCoarse(onChange: () => void): () => void {
  const mq = window.matchMedia(COARSE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function RouteButton() {
  // На сервере — «мышь»: разметка совпадёт с первым клиентским рендером,
  // а настоящий ответ подставится сразу после гидрации.
  const sameTab = useSyncExternalStore(
    subscribeCoarse,
    () => window.matchMedia(COARSE).matches,
    () => false
  );

  return (
    <a
      href={ROUTE_URL}
      target={sameTab ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="mt-3 flex items-center justify-center gap-2 w-full rounded-xl border border-blue-500/30 bg-blue-500/[0.06] hover:bg-blue-500/[0.12] hover:border-blue-500/50 text-blue-400 hover:text-blue-300 text-sm font-semibold py-2.5 transition-all"
    >
      <Navigation size={15} className="shrink-0" />
      Построить маршрут
    </a>
  );
}

const messengers = [
  {
    label: "Telegram",
    href: `https://t.me/${TG_HANDLE}`,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
  },
  {
    label: "MAX",
    href: MAX_URL,
    icon: <span className="w-4 h-4 flex items-center justify-center text-[11px] font-bold leading-none">M</span>,
  },
];

const legalLinks = [
  { label: "Подарочный сертификат", href: "/gift" },
  { label: "Политика конфиденциальности", href: "/privacy" },
  { label: "Публичная оферта", href: "/offer" },
  { label: "Согласие на обработку данных", href: "/consent" },
];

export default function Footer() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <>
    <footer id="contacts" className="bg-[#0a0a0a] border-t border-[#1e1e1e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {/* Контакты */}
          <div className="order-2 md:order-1">
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">Контакты</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-gray-300 text-sm">
                <MapPin size={16} className="text-blue-500 shrink-0 mt-0.5" />
                <span>г. Пермь, ул. Аркадия Гайдара 8б</span>
              </li>
              <li className="flex items-start gap-2.5 text-gray-400 text-sm pl-[26px]">
                <span>🚶 3 мин от ТЦ КИТ · 🚗 Парковка бесплатно</span>
              </li>
              <li>
                <a
                  href="tel:+79958654244"
                  className="flex items-center gap-2.5 text-gray-300 hover:text-blue-400 transition-colors text-sm"
                >
                  <Phone size={16} className="text-blue-500 shrink-0" />
                  <span>8 (995) 865-42-44</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-gray-400 text-sm">
                <Clock size={16} className="text-blue-500 shrink-0" />
                <span>Пн — Вс, 08:00 — 22:00</span>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-5">
              {messengers.map((m) => (
                <a
                  key={m.label}
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors text-sm"
                >
                  <span className="text-blue-500 shrink-0 flex items-center">{m.icon}</span>
                  {m.label}
                </a>
              ))}
            </div>
          </div>

          {/* Оффер первого экрана */}
          <div className="order-1 md:order-2 rounded-xl border border-[rgba(148,178,222,0.18)] bg-gradient-to-br from-blue-500/[0.08] to-transparent p-6 text-left">
            <p className="text-xl sm:text-2xl font-bold text-white leading-snug">{hero.title3}</p>
            <ul className="mt-4 space-y-2">
              {hero.offer.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[#DCE5F0] text-sm font-medium">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 shrink-0" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
                  {item}
                </li>
              ))}
            </ul>
            <button
              onClick={() => setModalOpen(true)}
              className="mt-6 w-full md:w-auto bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold py-4 px-8 rounded-md text-[15px] hover:opacity-90 transition-all shadow-2xl shadow-blue-500/30"
            >
              {hero.ctaPrimary}
            </button>
            {hero.ctaNote && (
              <p className="mt-3 text-[#93A2B8] text-[13px] leading-snug">{hero.ctaNote}</p>
            )}
          </div>

          {/* Карта */}
          <div className="order-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">Мы на карте</h3>
            <LazyFooterMap />
            {/*
              Кнопка маршрута рядом с картой, а не вместо неё.

              Виджет карты лежит в iframe: внутри него человек не построит
              маршрут в один клик, а клики там не отследить — это чужой домен.
              Человек, готовый приехать, до сегодняшнего дня не имел на сайте
              ни одной кнопки для этого; цель `maps_click` теперь считает
              именно его — самый горячий сигнал перед приходом в зал.
            */}
            <RouteButton />
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-[#1e1e1e] flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="GS Academy" width={120} height={40} quality={60} className="h-7 w-auto object-contain" />
            <p className="text-gray-500 text-xs">
              © {new Date().getFullYear()} GSAcademy. Все права защищены.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            {legalLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-gray-500 hover:text-blue-400 text-xs transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
    <LeadModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
