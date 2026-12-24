import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Brand } from "@/components/brand";

export default async function NotFound() {
  const t = await getTranslations();
  return (
    <main className="wrap page-space" id="main">
      <Brand />
      <h1>{t("errors.missing")}</h1>
      <p>{t("errors.missingText")}</p>
      <Link className="button primary" href="/novels">{t("site.exploreNovels")}</Link>
    </main>
  );
}
