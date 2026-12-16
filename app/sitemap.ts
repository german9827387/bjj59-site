import { MetadataRoute } from "next";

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
    { url: `${baseUrl}/vzroslym`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/personalnye-trenirovki`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/dlya-zhenshchin`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ceny`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/schedule`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/gift`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    // /privacy, /offer, /consent сюда не входят: они закрыты noindex, и
    // ссылка на них в карте сайта — противоречивый сигнал Вебмастеру.
  ];
}
