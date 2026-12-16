import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTICLES, BLOG_URL, formatBlogDate } from "@/lib/blog";
import FinalCta from "@/components/FinalCta";

const TITLE = "Блог GS academy: единоборства в Перми — советы и ответы";
const DESCRIPTION =
  "Статьи для новичков и родителей: с какого возраста вести ребёнка на единоборства, БЖЖ или грэпплинг, начало после 30 и 40 лет, что взять на первую тренировку.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: BLOG_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: BLOG_URL,
    siteName: "GS academy",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/gym1.jpg", alt: "Блог GS academy — единоборства в Перми" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/gym1.jpg"] },
};

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: "https://www.bjj59.ru" },
    { "@type": "ListItem", position: 2, name: "Блог", item: BLOG_URL },
  ],
};

export default function BlogIndexPage() {
  return (
    <>
      <section className="bg-[#0a0a0a] pt-28 pb-16 lg:pt-36 lg:pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Хлебные крошки" className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Главная</Link>
            <span className="mx-2">→</span>
            <span className="text-gray-300">Блог</span>
          </nav>
          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-4">
            Блог GS academy:{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">единоборства в Перми</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl mb-12">
            Короткие разборы для тех, кто только присматривается: ответы на вопросы родителей и новичков без воды.
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ARTICLES.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/blog/${a.slug}`}
                  className="group flex h-full flex-col bg-[#0d0d0d] border border-[#1a1a1a] hover:border-blue-500/30 rounded-2xl p-6 transition-colors"
                >
                  <p className="text-xs text-gray-500 mb-3">
                    {formatBlogDate(a.date)} · {a.readMinutes} мин чтения
                  </p>
                  <h2 className="text-white font-bold text-xl leading-snug mb-3">{a.h1}</h2>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{a.description}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-blue-400 text-sm font-semibold">
                    Читать
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta source="Блог (список), оффер перед подвалом" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
    </>
  );
}
