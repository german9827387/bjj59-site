import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Clock, Phone, Car, Footprints } from "lucide-react";
import { LandingHero, LandingSection, InfoCards, LandingLinks } from "@/components/LandingPage";
import FinalCta from "@/components/FinalCta";
import BreadcrumbsJsonLd from "@/components/BreadcrumbsJsonLd";
import { RouteButton } from "@/components/Footer";
import settingsJson from "@/data/settings.json";
import { TG_URL, MAX_URL, PHONE_URL } from "@/lib/contacts";

const URL = "https://www.bjj59.ru/kak-dobratsya";
const TITLE = "Как добраться до GS academy в Перми — Мотовилиха, ул. Аркадия Гайдара 8б";
const DESCRIPTION =
  "Как доехать до GS academy в Перми: ул. Аркадия Гайдара 8б, Мотовилиха (Городские Горки), 3 минуты пешком от ТЦ КИТ, бесплатная парковка. Карта, маршрут, часы работы и телефон.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["GS academy адрес", "как добраться GS academy Пермь", "единоборства Мотовилиха", "ул. Аркадия Гайдара 8б", "ТЦ КИТ Пермь"],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/gym2.jpg", alt: "Как добраться до GS academy в Перми" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/gym2.jpg"] },
};

const { contacts } = settingsJson;

// Факты — из components/Footer.tsx и data/settings.json. Остальное (остановки,
// фото входа) не придумываем; вход и этаж — со слов владельца 23.12.2026: TODO(владелец) ниже.
const ways = [
  {
    title: "От ТЦ КИТ",
    desc: "Идти пешком около 3 минут.",
  },
  {
    title: "На машине",
    desc: "Парковка — во дворе у входа, бесплатно. Для маршрута нажмите «Построить маршрут» под картой.",
  },
  {
    title: "Район",
    desc: "Мотовилихинский район, Городские Горки.",
  },
];

// Фото входа — от владельца, public/kak-dobratsya/ (23.12.2026); подписи шагов — его же.
const entranceSteps = [
  {
    src: "/kak-dobratsya/1-biznes-rezidenciya.webp",
    alt: "Офисный центр «Бизнес Резиденция» на улице Аркадия Гайдара 8Б в Перми",
    text: "Офисный центр «Бизнес Резиденция», ул. Аркадия Гайдара 8Б. Главный вход центра — не наш, идите вдоль здания направо.",
  },
  {
    src: "/kak-dobratsya/2-strelka.webp",
    alt: "Синяя стрелка «Центр фитнеса и единоборств» на стене здания",
    text: "Ищите синюю стрелку «Центр фитнеса и единоборств».",
  },
  {
    src: "/kak-dobratsya/3-prohod-vo-dvor.webp",
    alt: "Проход вдоль здания во двор, где находится бесплатная парковка",
    text: "Проходите вдоль здания во двор — там же бесплатная парковка.",
  },
  {
    src: "/kak-dobratsya/4-vhod.webp",
    alt: "Вход в GS academy под козырьком с вывеской ACADEMY, цокольный этаж",
    text: "Вход под козырьком с вывеской ACADEMY, цокольный этаж.",
  },
];
export default function HowToGetPage() {
  return (
    <>
      <LandingHero
        title="Как добраться до GS academy"
        tagline="Мотовилиха · Городские Горки · Парковка бесплатно"
        text={`Адрес: ${contacts.address}. Мотовилихинский район, 3 минуты пешком от ТЦ КИТ.`}
        bullets={["3 минуты пешком от ТЦ КИТ", "Парковка бесплатно", "Первое занятие бесплатно"]}
        source="Как добраться"
        ctaLabel="Записаться на бесплатное занятие →"
        image="/gym2.jpg"
      />
      <LandingSection eyebrow="Маршрут" title="Как до нас" accentWord="добраться" lead={`Адрес: ${contacts.address}.`}>
        <InfoCards items={ways} />
      </LandingSection>

      <LandingSection eyebrow="Карта" title="Мы на" accentWord="карте" tone="navy">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-[#1e1e1e] aspect-video">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=56.29609%2C58.001796&z=17&pt=56.29609,58.001796,pm2rdm&l=map"
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen
              loading="lazy"
              title="Карта GS academy — г. Пермь, ул. Аркадия Гайдара 8б"
              className="w-full h-full"
            />
          </div>
          <RouteButton />
          <a
            href={contacts.yandexMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block text-center text-[#3B82F6] text-sm hover:underline"
          >
            Открыть на Яндекс Картах →
          </a>
        </div>
      </LandingSection>

      <LandingSection
        eyebrow="Вход"
        title="Как найти"
        accentWord="вход"
        lead="Вход со двора, цокольный этаж. Парковка — во дворе у входа, бесплатно."
      >
        {/*
          TODO(владелец): остановки общественного транспорта (названия, маршруты) скрыты 23.12.2026,
          чтобы на сайте не было «уточняется». Не выдумывать — спросить; блок вернуть здесь.
        */}
        <ol className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5" data-testid="entrance">
          {entranceSteps.map((st, i) => (
            <li key={st.src} className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl overflow-hidden">
              <div className="relative aspect-[3/4]">
                <Image src={st.src} alt={st.alt} fill loading="lazy" sizes="(min-width: 640px) 384px, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-400 mb-2">Шаг {i + 1}</p>
                <p className="text-gray-300 text-sm leading-relaxed">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </LandingSection>

      <LandingSection eyebrow="Контакты" title="Часы работы и" accentWord="связь" tone="navy">
        <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-4">
          <div className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6 space-y-3 text-sm">
            <p className="flex items-start gap-3 text-gray-300">
              <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
              <span>{contacts.address}, Мотовилихинский район, Городские Горки</span>
            </p>
            <p className="flex items-start gap-3 text-gray-300">
              <Footprints size={18} className="text-blue-500 shrink-0 mt-0.5" />
              <span>3 минуты пешком от ТЦ КИТ</span>
            </p>
            <p className="flex items-start gap-3 text-gray-300">
              <Car size={18} className="text-blue-500 shrink-0 mt-0.5" />
              <span>Парковка бесплатно</span>
            </p>
          </div>
          <div className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-2xl p-6 space-y-3 text-sm">
            <p className="flex items-start gap-3 text-gray-300">
              <Clock size={18} className="text-blue-500 shrink-0 mt-0.5" />
              <span>Пн–Пт 10:00–22:30 · Сб 10:00–17:00 · Вс выходной</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone size={18} className="text-blue-500 shrink-0" />
              <a href={PHONE_URL} className="text-gray-300 hover:text-blue-400 transition-colors">
                {contacts.phone}
              </a>
            </p>
            <p className="flex gap-5 pl-[30px]">
              <a href={TG_URL} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-400 transition-colors">
                Telegram
              </a>
              <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-400 transition-colors">
                MAX
              </a>
            </p>
          </div>
        </div>
      </LandingSection>

      <LandingLinks current="/kak-dobratsya" />
      <FinalCta source="Как добраться, оффер перед подвалом" />
      <BreadcrumbsJsonLd name="Как добраться" path="/kak-dobratsya" />
    </>
  );
}
