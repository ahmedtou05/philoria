import { normalizeArabic } from "@/lib/format";
import { getCatalog } from "@/modules/catalog/public";
import { filterWorks, workUrl } from "@/modules/catalog/types";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q") ?? "";
  if (query.length > 160) return Response.json({ error: "Query too long" }, { status: 400 });
  const works = query.trim() ? filterWorks(await getCatalog(), query, "", normalizeArabic) : [];
  return Response.json({
    results: works.slice(0, 20).map(({ slug, title, author }) => ({ title, author: author.name, href: workUrl(slug) })),
  });
}
