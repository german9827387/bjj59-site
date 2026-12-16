import { breadcrumbList } from "@/lib/breadcrumbs";

export default function BreadcrumbsJsonLd({ name, path }: { name: string; path: string }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList(name, path)) }}
    />
  );
}
