import { notFound } from "next/navigation";
import { Cover } from "@/modules/catalog/components";
import { sampleWork } from "@/modules/catalog/fixture";

export const metadata = { title: "معرض التصميم", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function GalleryPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <div className="wrap page-space">
    <h1>معرض التصميم</h1>
    <section>
      <h2>الخطوط</h2>
      <h3>حيث تبدأ العوالم</h3>
      <p>اقرأ روايات عربية أصلية وتعرّف على كتّابها.</p>
      <p style={{ fontFamily: "Noto Naskh Arabic, serif", fontSize: 22 }}>كان الممرّ ساكنًا تحت ضوء القمر.</p>
    </section>
    <section>
      <h2>الأزرار</h2>
      <div className="actions"><button className="button primary" type="button">زر أساسي</button>
        <button className="button outline" type="button">زر ثانوي</button>
        <button className="button primary" type="button" disabled>زر غير متاح</button></div>
    </section>
    <section>
      <h2>الغلاف</h2><div style={{ width: 140 }}><Cover work={sampleWork} /></div>
    </section>
  </div>;
}
