"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { X } from "lucide-react";

import { navigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";

gsap.registerPlugin(useGSAP);

export function SiteMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  const { contextSafe } = useGSAP({
    scope: dialogRef,
  });

  function openMenu() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    dialog.showModal();
    animateMenu(dialog);
  }

  const animateMenu = contextSafe((dialog: HTMLDialogElement) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.fromTo(
      dialog,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 0.25,
        ease: "power2.out",
        overwrite: true,
      },
    );

    gsap.fromTo(
      dialog.querySelectorAll("[data-menu-item]"),
      {
        y: 30,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.07,
        ease: "power3.out",
        overwrite: true,
      },
    );
  });

  function closeMenu() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-haspopup="dialog"
        aria-label="فتح القائمة"
        className="group flex min-h-11 items-center gap-4 text-sm"
      >
        <span>القائمة</span>

        <span aria-hidden="true" className="flex w-7 flex-col items-end gap-1.5">
          <span className="h-px w-7 bg-current" />

          <span className="h-px w-5 bg-current transition-all duration-200 group-hover:w-7" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="القائمة الرئيسية"
        className="m-0 h-dvh max-h-none w-full max-w-none border-0 bg-background p-0 text-foreground backdrop:bg-black/60"
      >
        <div className="flex min-h-full flex-col page-padding">
          <div className="flex h-(--header-height) items-center justify-between">
            <span className="font-display text-4xl font-bold">{siteConfig.name}</span>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="إغلاق القائمة"
              className="flex min-h-11 items-center gap-3 text-sm transition-opacity hover:opacity-60"
            >
              <span>إغلاق</span>

              <X size={22} strokeWidth={1.25} />
            </button>
          </div>

          <nav
            aria-label="التنقل الرئيسي"
            className="flex flex-1 flex-col justify-center py-16"
          >
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onNavigate={closeMenu}
                data-menu-item
                aria-current={pathname === item.href ? "page" : undefined}
                className="group flex items-center gap-6 border-b border-border py-5 md:gap-10 md:py-8"
              >
                <span dir="ltr" className="text-xs text-muted tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-tight transition-colors duration-200 group-hover:text-accent">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-between py-8 text-xs text-muted">
            <span>منصة مستقلة للأدب العربي</span>

            <span dir="ltr">© {new Date().getFullYear()} Philoria</span>
          </div>
        </div>
      </dialog>
    </>
  );
}
