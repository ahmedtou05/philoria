import type { MetadataRoute } from "next";
import { getSiteOrigin } from "@/lib/site-origin";
import { getCatalog } from "@/modules/catalog/public";
import { readUrl, workUrl } from "@/modules/catalog/types";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteOrigin();
  if (!origin) return [];
  const works = (await getCatalog()).filter((work) => !work.sample);
  const routes = new Set(["/", "/novels", "/about", "/publish"]);
  for (const work of works) {
    routes.add(workUrl(work.slug));
    routes.add(workUrl(work.slug) + "/chapters");
    routes.add("/authors/" + work.author.handle);
    if (work.excerpt) routes.add(workUrl(work.slug) + "/experience");
    for (const chapter of work.chapters) routes.add(readUrl(work.slug, chapter.slug));
  }
  return [...routes].map((url) => ({ url: origin + url }));
}
