import Link from "next/link";
import { useTranslations } from "next-intl";

export function BookMark({ className }: { className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 48 48" fill="currentColor">
      <path d="M23.6 2C21.8 11.4 18.4 16.3 13.8 17.8c1.8.4 3.4 1.1 4.7 1.8 4.6-2.4 4.5-10.4 5.1-17.6Zm.8 0c1.8 9.4 5.2 14.3 9.8 15.8-1.8.4-3.4 1.1-4.7 1.8-4.6-2.4-4.5-10.4-5.1-17.6Z"/>
      <path d="M8 18c6.5.2 12.2 3.1 14.7 8.1C19 22.2 13.2 20 6.8 19.5Zm-2.8 3.6c7.7.2 13.4 2.1 17.5 6.5C18 25.1 11.9 23.5 3.8 23.4ZM2.7 25c8.6.2 17.2 1.9 19.7 6.1 1.1 2 1.1 8.8 1.3 14.9C20.9 34.4 16.6 29.2 0 28.2Zm37.3-7c-6.5.2-12.2 3.1-14.7 8.1 3.7-3.9 9.5-6.1 15.9-6.6Zm2.8 3.6c-7.7.2-13.4 2.1-17.5 6.5 4.7-3 10.8-4.6 18.9-4.7Zm2.5 3.4c-8.6.2-17.2 1.9-19.7 6.1-1.1 2-1.1 8.8-1.3 14.9 2.8-11.6 7.1-16.8 23.7-17.8Z"/>
    </svg>
  );
}

export function Brand() {
  const t = useTranslations("site");
  return (
    <Link href="/" className="brand" aria-label={t("name")}>
      <BookMark />
      <strong>{t("name")}</strong>
    </Link>
  );
}
