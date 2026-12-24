import { getTranslations } from "next-intl/server";
import { getCatalog } from "@/modules/catalog/public";
import { LibraryContents } from "@/modules/reading/library-ui";

export const metadata = { title: "مكتبتي", robots: { index: false, follow: false } };

export default async function LibraryPage() {
  const [t, works] = await Promise.all([getTranslations(), getCatalog()]);
  return <div className="wrap page-space">
    <h1>{t("site.library")}</h1><p className="muted">{t("reader.local")}</p>
    <LibraryContents works={works} />
  </div>;
}
