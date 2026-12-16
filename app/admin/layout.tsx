import type { Metadata } from "next";
import AdminShell from "./AdminShell";

/**
 * Серверная обёртка ради метаданных: оболочка админки — клиентский компонент
 * (usePathname, состояние меню), а `metadata` из клиентского файла не
 * экспортируется. Без своих метаданных /admin/* наследовал title и canonical
 * главной, а закрыт от индексации был только строкой в robots.txt.
 */
export const metadata: Metadata = {
  title: "Админка | GS academy",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
