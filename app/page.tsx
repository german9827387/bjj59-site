import { Suspense } from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import UpcomingClasses from "@/components/UpcomingClasses";
import FinalCta from "@/components/FinalCta";

const ForWhom = dynamic(() => import("@/components/ForWhom"));
const Directions = dynamic(() => import("@/components/Directions"));
const WhyUs = dynamic(() => import("@/components/WhyUs"));
const Reviews = dynamic(() => import("@/components/Reviews"));
const LeadForm = dynamic(() => import("@/components/LeadForm"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const PersonalTraining = dynamic(() => import("@/components/PersonalTraining"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const FirstTraining = dynamic(() => import("@/components/FirstTraining"));
const GymGallery = dynamic(() => import("@/components/GymGallery"));
const Awards = dynamic(() => import("@/components/Awards"));
const Results = dynamic(() => import("@/components/Results"));
const News = dynamic(() => import("@/components/News"));

export const metadata: Metadata = {
  alternates: { canonical: "https://www.bjj59.ru" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ForWhom />
      <Directions />
      {/* Сразу после направлений: человек выбрал дисциплину — и тут же видит,
          когда ближайшее занятие и что на него можно записаться. */}
      <UpcomingClasses />
      <GymGallery />
      {/* <Trainers /> — блок скрыт; при возврате вернуть и ссылку в navLinks (components/Navbar.tsx) */}
      <WhyUs />
      {/* Вопросы взрослых новичков — до отзывов и формы: снимаем «поздно ли
          мне» прежде, чем просим оставить телефон. */}
      <FAQ variant="adults" />
      <Reviews />
      <LeadForm />
      <Pricing taxBadge="home" />
      <PersonalTraining />
      <FAQ />
      <FirstTraining />
      <Awards />
      <Results />
      <Suspense>
        <News />
      </Suspense>
      {/* Последний экран перед подвалом: оффер с кнопкой записи. */}
      <FinalCta />
    </>
  );
}
