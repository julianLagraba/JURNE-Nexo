"use client";

import { FileText, Link2, ExternalLink } from "lucide-react";
import type { Version } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

export function VistaPrevia({ version }: { version: Version }) {
  const toast = useToast();

  if (version.contenido.tipo === "enlace") {
    return (
      <div className="flex flex-col gap-3">
        <div className="overflow-hidden rounded-control border border-gris-perla">
          <div className="flex items-center gap-2 border-b border-gris-perla bg-lavanda-palida/50 px-3 py-2">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-gris-perla" />
              <span className="h-2.5 w-2.5 rounded-full bg-gris-perla" />
              <span className="h-2.5 w-2.5 rounded-full bg-gris-perla" />
            </span>
            <span className="ml-2 flex-1 truncate rounded bg-white px-2 py-1 text-xs text-grafito-suave">
              {version.contenido.url}
            </span>
          </div>
          <div className="flex h-44 items-center justify-center bg-lavanda-palida/30">
            <div className="text-center">
              <Link2 size={24} strokeWidth={1.5} className="mx-auto text-grafito-tenue" />
              <p className="mt-2 px-4 text-sm text-grafito-suave">
                {version.contenido.descripcion ?? "Contenido externo"}
              </p>
            </div>
          </div>
        </div>
        <Button
          variant="outline"
          href={version.contenido.url ?? "#"}
          className="w-full"
        >
          <ExternalLink size={16} strokeWidth={2} />
          Abrir entregable
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex h-44 items-center justify-center rounded-control border border-gris-perla bg-lavanda-palida/30">
        <div className="px-4 text-center">
          <FileText size={28} strokeWidth={1.5} className="mx-auto text-grafito-tenue" />
          <p className="mt-2 text-sm font-medium text-grafito">
            {version.contenido.nombreArchivo}.{version.contenido.extension}
          </p>
          {version.contenido.descripcion && (
            <p className="mt-0.5 text-xs text-grafito-suave">
              {version.contenido.descripcion}
            </p>
          )}
        </div>
      </div>
      <Button
        variant="outline"
        className="w-full"
        onClick={() =>
          toast("Archivo de muestra: la descarga real llega en una próxima iteración.", {
            tipo: "info",
          })
        }
      >
        <ExternalLink size={16} strokeWidth={2} />
        Abrir entregable
      </Button>
    </div>
  );
}
