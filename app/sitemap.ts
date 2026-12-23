import { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.bjj59.ru";
  const now = new Date();
  return [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/bjj`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/mma`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/boxing`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/grappling`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/deti`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/borba-dlya-detej`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/boks-dlya-detey`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/boks-dlya-vzroslyh`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/vzroslym`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/personalnye-trenirovki`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/dlya-zhenshchin`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/samooborona-dlya-zhenshchin`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/edinoborstva-motoviliha`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/ceny`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/schedule`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/kak-dobratsya`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/programma`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/sinij-poyas`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/nalogovyj-vychet`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/gift`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...ARTICLES.map((a) => ({
      url: `${baseUrl}/blog/${a.slug}`,
      lastModified: new Date(a.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // /privacy, /offer, /consent сюда не входят: они закрыты noindex, и
    // ссылка на них в карте сайта — противоречивый сигнал Вебмастеру.
  ];
}
