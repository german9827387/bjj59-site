"use client";
import dynamic from "next/dynamic";

// MobileCTA — тяжёлый, не нужны при SSR
// ssr: false здесь валиден т.к. это "use client" компонент
const MobileCTA = dynamic(() => import("@/components/MobileCTA"), { ssr: false });

export function ClientShells() {
  return (
    <>
      <MobileCTA />
    </>
  );
}
