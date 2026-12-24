import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getCatalog } from "@/modules/catalog/public";

export const metadata = { title: "الكتّاب" };

export default async function AuthorsPage() {
  const [t, works] = await Promise.all([getTranslations(), getCatalog()]);
  const authors = [...new Map(works.map(({ author }) => [author.handle, author])).values()];
  return <div className="wrap page-space">
    <h1>{t("site.authors")}</h1>
    {authors.length ? <ul className="plain-list">{authors.map((author) =>
      <li key={author.handle}><Link href={"/authors/" + author.handle}>{author.name}</Link></li>)}</ul>
      : <p>{t("catalog.empty")}</p>}
  </div>;
}
