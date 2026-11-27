"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { useNexo } from "@/lib/store";
import { Logo } from "@/components/Logo";
import { Select } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

export function PortalNav() {
  const { data, config, seleccionarClientePortal } = useNexo();
  const pathname = usePathname();
  const cliente = data.clientes.find((c) => c.id === config.clientePortalId);

  return (
    <header className="portal-nav sticky top-0 z-30 border-b border-gris-perla bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-4xl items-center gap-3 px-4 sm:px-6">
        <Link href="/portal" aria-label="Inicio del portal">
          <Logo size="sm" />
        </Link>
        <span className="hidden text-sm text-grafito-tenue sm:inline">
          · {config.nombreEspacio}
        </span>

        <div className="ml-auto flex items-center gap-2">
          <Select
            value={config.clientePortalId ?? ""}
            onChange={(e) => seleccionarClientePortal(e.target.value || null)}
            aria-label="Cambiar de cliente"
            className="h-9 w-36 text-sm sm:w-48"
          >
            {data.clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nombre}
              </option>
            ))}
          </Select>

          <Link
            href="/portal"
            className={cn(
              "hidden rounded-control px-3 py-2 text-sm font-medium transition-colors sm:inline-flex",
              pathname === "/portal"
                ? "bg-lavanda-pastel text-grafito"
                : "text-grafito-suave hover:bg-lavanda-palida hover:text-grafito",
            )}
          >
            Mis proyectos
          </Link>

          <Link
            href="/acceso"
            aria-label="Salir de la demo"
            className="flex h-9 w-9 items-center justify-center rounded-control text-grafito-suave transition-colors hover:bg-lavanda-palida hover:text-grafito"
          >
            <LogOut size={17} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </header>
  );
}
