"use client";

import Link from "next/link";
import { Menu, Eye } from "lucide-react";
import { useNexo } from "@/lib/store";
import { Avatar } from "@/components/ui/Avatar";

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const { config, data } = useNexo();

  const perfil = data.estudio.integrantes.find(
    (i) => i.nombre === config.nombrePerfil,
  );

  return (
    <header className="glass sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-gris-perla px-4 sm:px-6">
      <button
        type="button"
        onClick={onMenu}
        aria-label="Abrir menú"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control text-grafito hover:bg-lavanda-palida lg:hidden"
      >
        <Menu size={20} strokeWidth={2} />
      </button>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-grafito">
          {config.nombreEspacio}
        </p>
        <p className="truncate text-xs text-grafito-tenue">Panel del estudio</p>
      </div>

      <Link
        href="/portal"
        className="hidden items-center gap-2 rounded-control border border-gris-perla bg-white px-3.5 py-2 text-sm font-medium text-grafito transition-colors hover:bg-lavanda-palida/50 sm:inline-flex"
      >
        <Eye size={16} strokeWidth={2} aria-hidden="true" />
        Ver como cliente
      </Link>

      <div className="flex items-center gap-2.5 border-l border-gris-perla pl-3">
        {perfil ? (
          <>
            <Avatar nombre={perfil.nombre} id={perfil.id} size="sm" />
            <div className="hidden md:block">
              <p className="text-sm font-semibold leading-tight text-grafito">
                {perfil.nombre}
              </p>
              <p className="text-xs capitalize text-grafito-tenue">{perfil.rol}</p>
            </div>
          </>
        ) : (
          <Avatar nombre={config.nombrePerfil} id="perfil" size="sm" />
        )}
      </div>
    </header>
  );
}
