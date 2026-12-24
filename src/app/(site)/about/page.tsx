import { getTranslations } from "next-intl/server";

export const metadata = { title: "من نحن" };

export default async function AboutPage() {
  const t = await getTranslations("site");
  return <div className="wrap page-space editorial-page"><h1>{t("about")}</h1>
    <p>فيلوريا منصة نشر للروايات العربية الأصلية. تجمع المنصة الروايات وفصولها والكتّاب في مكان واحد، وتتيح قراءة الفصول المنشورة للجميع.</p>
  </div>;
}
