const SITE_URL = "https://www.bjj59.ru";

/** JSON-LD BreadcrumbList: «Главная» → текущая страница. path — "/bjj", без завершающего слэша. */
export function breadcrumbList(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Главная", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}
