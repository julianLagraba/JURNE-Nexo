"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, Eye, Link2 } from "lucide-react";
import type { Entregable } from "@/lib/types";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

export function CompartirDialog({
  open,
  onClose,
  entregable,
}: {
  open: boolean;
  onClose: () => void;
  entregable: Entregable | null;
}) {
  const router = useRouter();
  const toast = useToast();
  const [copiado, setCopiado] = useState(false);

  if (!entregable) return null;

  const enlace = `/revision/${entregable.token}`;
  const enlaceAbsoluto =
    typeof window !== "undefined"
      ? `${window.location.origin}${enlace}`
      : enlace;

  async function copiar() {
    try {
      await navigator.clipboard.writeText(enlaceAbsoluto);
      setCopiado(true);
      toast("Enlace copiado al portapapeles.", { tipo: "info" });
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      toast("No se pudo copiar. Copiá la URL desde la barra del navegador.", {
        tipo: "error",
      });
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Versión publicada"
      description="Tu cliente ya puede abrir este enlace y decidir sobre la versión."
      width="max-w-md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cerrar
          </Button>
          <Button
            onClick={() => {
              onClose();
              router.push(enlace);
            }}
          >
            <Eye size={16} strokeWidth={2} />
            Ver como cliente
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <div className="rounded-control border border-gris-perla bg-lavanda-palida/50 p-3">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-grafito-tenue">
            <Link2 size={13} strokeWidth={2} /> Enlace de revisión
          </p>
          <p className="mt-1.5 break-all text-sm font-medium text-grafito">
            {enlaceAbsoluto}
          </p>
        </div>
        <p className="text-sm text-grafito-suave">
          El enlace abre directamente la versión compartida. Si tu cliente no lo
          recibió, podés copiarlo y mandarlo por el canal que uses.
        </p>
        <Button variant="outline" onClick={copiar} className="w-full">
          {copiado ? (
            <Check size={16} strokeWidth={2} />
          ) : (
            <Copy size={16} strokeWidth={2} />
          )}
          {copiado ? "Copiado" : "Copiar enlace"}
        </Button>
      </div>
    </Dialog>
  );
}
