import { getTranslations } from "next-intl/server";

export const metadata = { title: "انشر معنا" };

export default async function PublishPage() {
  const t = await getTranslations();
  return <div className="wrap page-space editorial-page">
    <h1>{t("site.publish")}</h1><p>{t("publish.intro")}</p>
    <section><h2>{t("publish.eligibility")}</h2><p>{t("publish.eligibilityText")}</p></section>
    <section><h2>{t("publish.process")}</h2><p>{t("publish.processText")}</p></section>
    <details><summary>{t("publish.faq")}</summary><p>{t("publish.faqText")}</p></details>
    <p className="muted">{t("publish.closed")}</p>
  </div>;
}
