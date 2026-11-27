"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "@/components/studio/Sidebar";
import { Topbar } from "@/components/studio/Topbar";

export default function EstudioLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <div className="nexo-workspace flex min-h-screen bg-white">
      <Sidebar open={menuAbierto} onClose={() => setMenuAbierto(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setMenuAbierto(true)} />
        <main className="workspace-main mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
