import type { ReactNode } from "react";

import { SiteHeader } from "@/components/layout/site-header";

type PublicLayoutProps = {
  children: ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <div className="flex-1">{children}</div>
    </div>
  );
}
