import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Brand } from "@/components/brand";
import { MobileNav } from "@/components/site-nav";
import { getCatalog } from "@/modules/catalog/public";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const t = await getTranslations("site");
  const works = await getCatalog();
  const entries = works.map((work) => ({ work: work.slug, chapters: work.chapters.map((chapter) => chapter.slug) }));
  return <div className="site">
    <a className="skip-link" href="#main">{t("skip")}</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label={t("menu")}>
          <Link href="/novels">{t("explore")}</Link>
          {works.length > 0 && <Link href="/authors">{t("authors")}</Link>}
          <Link href="/library">{t("library")}</Link>
          <Link href="/publish">{t("publish")}</Link>
        </nav>
        <Link className="icon-button header-search" href="/novels#search" aria-label={t("search")}><Search size={20} /></Link>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="river-plate" aria-hidden="true"><Image src="/art/river.webp" alt="" fill sizes="100vw" /></div>
      <div className="wrap footer-inner">
        <Brand />
        <nav aria-label={t("about")}>
          <Link href="/about">{t("about")}</Link>
          <Link href="/publish">{t("publish")}</Link>
          <Link href="/novels">{t("explore")}</Link>
        </nav>
      </div>
    </footer>
    <MobileNav entries={entries} />
  </div>;
}
