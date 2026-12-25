import { siteConfig } from "@/config/site";
import Link from "next/link";
import { SiteMenu } from "./site-menu";

export function SiteHeader() {
  return (
    <header className="relative z-30 flex h-(--header-height) items-center justify-between page-padding">
      <Link
        href="/"
        aria-label="فيلوريا - الصفحة الرئيسية"
        className="font-display text-4xl leading-none font-bold transition-opacity duration-200 hover:opacity-70 md:text-5xl"
      >
        {siteConfig.name}
      </Link>

      <SiteMenu />
    </header>
  );
}
