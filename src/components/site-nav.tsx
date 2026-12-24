"use client";

import Link from "next/link";
import { BookOpen, Bookmark, Compass, House, Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { useLocalLibrary } from "@/modules/reading/local";
import { readUrl } from "@/modules/catalog/types";

type Entry = { work: string; chapters: string[] };

export function MobileNav({ entries }: { entries: Entry[] }) {
  const t = useTranslations("site");
  const read = useTranslations("catalog");
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const recent = Object.values(useLocalLibrary().progress).sort((a, b) => b.updatedAt - a.updatedAt)
    .find((position) => entries.some((entry) => entry.work === position.work && entry.chapters.includes(position.chapter)));
  const first = entries.find((entry) => entry.chapters.length);
  const action = recent ? readUrl(recent.work, recent.chapter)
    : first ? readUrl(first.work, first.chapters[0]) : "/novels";
  const close = () => { if (menu.current) menu.current.open = false; };

  return <nav className="mobile-nav" aria-label={t("menu")}>
    <Link href="/" aria-current={path === "/" ? "page" : undefined} onClick={close}><House />{t("home")}</Link>
    <Link href="/novels" aria-current={path === "/novels" ? "page" : undefined} onClick={close}><Compass />{t("explore")}</Link>
    {first && <Link className="mobile-read" href={action} onClick={close}><BookOpen />{read(recent ? "resume" : "start")}</Link>}
    <Link href="/library" aria-current={path === "/library" ? "page" : undefined} onClick={close}><Bookmark />{t("library")}</Link>
    <details ref={menu}><summary><Menu />{t("menu")}</summary>
      <div className="mobile-menu">
        <Link href="/novels#search" onClick={close}><Search size={18} />{t("search")}</Link>
        <Link href="/authors" onClick={close}>{t("authors")}</Link>
        <Link href="/publish" onClick={close}>{t("publish")}</Link>
      </div>
    </details>
  </nav>;
}
