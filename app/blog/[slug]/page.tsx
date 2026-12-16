import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ARTICLES, BLOG_URL, RELATED_LABELS, articleUrl, formatBlogDate, getArticle } from "@/lib/blog";
import { LandingSection, LandingFaq, LandingLinks, LandingCtaButton } from "@/components/LandingPage";
import FinalCta from "@/components/FinalCta";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const url = articleUrl(slug);
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      siteName: "GS academy",
      locale: "ru_RU",
      type: "article",
      publishedTime: article.date,
      images: [{ url: "/gym1.jpg", alt: article.h1 }],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: ["/gym1.jpg"] },
  };
}

const ORG = {
  "@type": "Organization",
  name: "GS academy",
  url: "https://www.bjj59.ru",
  logo: { "@type": "ImageObject", url: "https://www.bjj59.ru/logo.png" },
};

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const url = articleUrl(slug);
  const source = `Блог: ${slug}`;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.h1,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: "ru-RU",
    mainEntityOfPage: url,
    image: "https://www.bjj59.ru/gym1.jpg",
    author: ORG,
    publisher: ORG,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: "https://www.bjj59.ru" },
      { "@type": "ListItem", position: 2, name: "Блог", item: BLOG_URL },
      { "@type": "ListItem", position: 3, name: article.h1, item: url },
    ],
  };

  return (
    <>
      <article className="bg-[#0a0a0a] pt-28 pb-14 lg:pt-36 lg:pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <nav aria-label="Хлебные крошки" className="text-sm text-gray-500 mb-6 flex flex-wrap gap-x-2">
            <Link href="/" className="hover:text-white transition-colors">Главная</Link>
            <span>→</span>
            <Link href="/blog" className="hover:text-white transition-colors">Блог</Link>
            <span>→</span>
            <span className="text-gray-300">{article.h1}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">{article.h1}</h1>
          <p className="text-sm text-gray-500 mb-10">
            {formatBlogDate(article.date)} · {article.readMinutes} мин чтения
          </p>

          <div className="max-w-[70ch]">
            {article.sections.map((s) => (
              <section key={s.h2} className="mb-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-4 leading-snug">{s.h2}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="text-gray-300 text-base sm:text-lg leading-[1.7] mb-4">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="list-disc pl-6 space-y-2 mb-4 marker:text-blue-500">
                    {s.list.map((li) => (
                      <li key={li} className="text-gray-300 text-base sm:text-lg leading-[1.7]">
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-12 rounded-2xl border border-blue-500/20 bg-blue-500/[0.06] p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">Записаться на бесплатное занятие</h2>
              <p className="text-gray-300 leading-relaxed mb-5">
                Первое занятие в GS academy бесплатное, экипировку на первую тренировку выдают на месте.
              </p>
              <LandingCtaButton source={source}>Записаться на бесплатное занятие</LandingCtaButton>
            </div>

            <h2 className="text-xl font-bold text-white mt-12 mb-4">Читайте на сайте</h2>
            <ul className="grid gap-3">
              {article.related.map((href) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center justify-between gap-3 bg-[#0d0d0d] border border-[#1a1a1a] hover:border-white/20 rounded-xl px-5 py-4 text-gray-200 hover:text-white transition-colors"
                  >
                    <span className="font-semibold text-sm">{RELATED_LABELS[href] ?? href}</span>
                    <ArrowRight size={15} className="shrink-0 text-gray-500 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <LandingSection eyebrow="Вопросы" title="Частые вопросы" accentWord="по теме" tone="navy">
        <LandingFaq items={article.faq} />
      </LandingSection>
      <LandingLinks current="/blog" />
      <FinalCta source={source} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </>
  );
}
