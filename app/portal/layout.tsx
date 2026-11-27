import type { ReactNode } from "react";
import { PortalNav } from "@/components/portal/PortalNav";

export default function PortalLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="nexo-portal min-h-screen bg-white">
      <PortalNav />
      <main className="portal-main mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
        {children}
      </main>
    </div>
  );
}
