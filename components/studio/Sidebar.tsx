"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  FolderKanban,
  Package,
  Users,
  Activity,
  Settings,
  X,
  FlaskConical,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/Logo";
import { useNexo } from "@/lib/store";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

const items: NavItem[] = [
  { href: "/estudio/inicio", label: "Inicio", icon: Home },
  { href: "/estudio/proyectos", label: "Proyectos", icon: FolderKanban },
  { href: "/estudio/entregables", label: "Entregables", icon: Package },
  { href: "/estudio/clientes", label: "Clientes", icon: Users },
  { href: "/estudio/actividad", label: "Actividad", icon: Activity },
  { href: "/estudio/configuracion", label: "Configuración", icon: Settings },
];

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Principal" className="flex flex-col gap-1">
      {items.map((item) => {
        const activo =
          pathname === item.href || pathname.startsWith(item.href + "/");
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={activo ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-control px-3 py-2.5 text-sm font-medium transition-colors duration-150",
              activo
                ? "bg-lavanda-pastel text-grafito"
                : "text-grafito-suave hover:bg-azul-hielo/60 hover:text-grafito",
            )}
          >
            <Icon size={18} strokeWidth={2} className="shrink-0" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { config } = useNexo();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-grafito/25 lg:hidden animate-fade-in"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={cn(
          "workspace-sidebar fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gris-perla bg-lavanda-palida transition-transform duration-200 lg:static lg:z-auto lg:w-64 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <Link href="/estudio/inicio" onClick={onClose}>
            <Logo size="md" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="flex h-9 w-9 items-center justify-center rounded-control text-grafito-suave hover:bg-azul-hielo/60 hover:text-grafito lg:hidden"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3">
          <NavList onNavigate={onClose} />
        </div>

        <div className="p-4">
          <div className="rounded-card border border-gris-perla bg-white/70 p-4">
            <div className="flex items-center gap-2 text-grafito">
              <FlaskConical size={15} strokeWidth={2} className="text-grafito-suave" />
              <span className="text-sm font-semibold">Modo demo</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-grafito-suave">
              Los entregables creados acá se pueden abrir en este mismo navegador.
            </p>
          </div>
          <p className="mt-3 px-1 text-xs text-grafito-tenue">
            {config.nombreEspacio} · NEXO
          </p>
        </div>
      </aside>
    </>
  );
}
