import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Syne, Urbanist } from "next/font/google";
import "./globals.css";
import { ProveedorNexo } from "@/lib/store";
import { ProveedorToast } from "@/components/ui/Toast";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXO · Compartí, revisá, aprobá",
  description:
    "NEXO permite a estudios creativos compartir entregables, recibir devoluciones y registrar aprobaciones por versión.",
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="es-AR" className={`${syne.variable} ${urbanist.variable}`}>
      <body className="min-h-screen bg-white text-grafito">
        <ProveedorNexo>
          <ProveedorToast>{children}</ProveedorToast>
        </ProveedorNexo>
      </body>
    </html>
  );
}
