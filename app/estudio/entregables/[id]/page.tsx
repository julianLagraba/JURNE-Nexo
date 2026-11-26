"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Copy,
  Check,
  Eye,
  PackagePlus,
  Send,
  MessageSquareText,
} from "lucide-react";
import { useNexo } from "@/lib/store";
import type { Entregable, Version } from "@/lib/types";
import { versionActual } from "@/lib/selectors";
import { fechaCorta, fechaRelativa } from "@/lib/format";
import { EstadoVersionBadge } from "@/components/EstadoBadge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { EmptyState } from "@/components/ui/EmptyState";
import { EntregableForm } from "@/components/studio/EntregableForm";
import { CompartirDialog } from "@/components/studio/CompartirDialog";
import { useToast } from "@/components/ui/Toast";
import { VistaPrevia } from "@/components/VistaPrevia";
import { cn } from "@/lib/utils";

export default function EntregableDetallePage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { data } = useNexo();
  const toast = useToast();

  const entregable = data.entregables.find((e) => e.id === params.id);
  const [versionSeleccionada, setVersionSeleccionada] = useState<string | null>(null);
  const [formAbierto, setFormAbierto] = useState(false);
  const [publicado, setPublicado] = useState<Entregable | null>(null);
  const [copiado, setCopiado] = useState(false);

  if (!entregable) {
    return (
      <Card>
        <CardBody>
          <EmptyState
            icon={<PackagePlus size={22} strokeWidth={2} />}
            title="Entregable no encontrado"
            description="Este entregable no existe o fue eliminado."
            action={
              <Button href="/estudio/entregables" variant="secondary">
                Volver a entregables
              </Button>
            }
          />
        </CardBody>
      </Card>
    );
  }

  const proyecto = data.proyectos.find((p) => p.id === entregable.proyectoId);
  const cliente = proyecto
    ? data.clientes.find((c) => c.id === proyecto.clienteId)
    : undefined;

  const actual = versionActual(entregable);
  const seleccionada =
    entregable.versiones.find((v) => v.id === versionSeleccionada) ?? actual;

  const versionesOrdenadas = [...entregable.versiones].sort(
    (a, b) => b.numero - a.numero,
  );

  const decisionSeleccionada = seleccionada
    ? data.decisiones.find((d) => d.versionId === seleccionada.id)
    : undefined;

  const enlaceRevision = `/revision/${entregable.token}`;
  const enlaceAbsoluto =
    typeof window !== "undefined"
      ? `${window.location.origin}${enlaceRevision}`
      : enlaceRevision;

  async function copiarEnlace() {
    try {
      await navigator.clipboard.writeText(enlaceAbsoluto);
      setCopiado(true);
      toast("Enlace copiado al portapapeles.", { tipo: "info" });
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      toast("No se pudo copiar el enlace.", { tipo: "error" });
    }
  }

  const esBorrador = actual?.estado === "borrador";

  return (
    <>
      <button
        onClick={() => router.back()}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-grafito-suave transition-colors hover:text-grafito"
      >
        <ArrowLeft size={16} strokeWidth={2} /> Volver
      </button>

      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          {proyecto && (
            <p className="text-sm text-grafito-suave">
              {proyecto.nombre}
              {cliente ? ` · ${cliente.empresa}` : ""}
            </p>
          )}
          <h1 className="titulo-editorial mt-0.5 text-2xl sm:text-[30px] leading-tight">
            {entregable.nombre}
          </h1>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Button variant="outline" onClick={copiarEnlace}>
            {copiado ? (
              <Check size={16} strokeWidth={2} />
            ) : (
              <Copy size={16} strokeWidth={2} />
            )}
            Copiar enlace
          </Button>
          <Button variant="secondary" href={enlaceRevision}>
            <Eye size={16} strokeWidth={2} />
            Ver como cliente
          </Button>
          <Button onClick={() => setFormAbierto(true)}>
            {esBorrador ? (
              <Send size={16} strokeWidth={2} />
            ) : (
              <PackagePlus size={16} strokeWidth={2} />
            )}
            {esBorrador ? "Publicar versión" : "Nueva versión"}
          </Button>
        </div>
      </div>

      {/* Selector de versión */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-medium text-grafito-suave">Versión:</span>
        {versionesOrdenadas.map((v) => (
          <button
            key={v.id}
            onClick={() => setVersionSeleccionada(v.id)}
            aria-pressed={seleccionada?.id === v.id}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
              seleccionada?.id === v.id
                ? "border-grafito bg-grafito text-white"
                : "border-gris-perla bg-white text-grafito-suave hover:bg-lavanda-palida/50",
            )}
          >
            v{v.numero}
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                seleccionada?.id === v.id ? "bg-white/80" : estadoDot(v),
              )}
            />
          </button>
        ))}
      </div>

      {seleccionada && (
        <div className="grid gap-6 lg:grid-cols-[7fr_5fr]">
          <div className="flex flex-col gap-6">
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between border-b border-gris-perla bg-lavanda-palida/50 px-5 py-3">
                <span className="text-sm font-semibold text-grafito">
                  Vista previa
                </span>
                <span className="text-xs text-grafito-tenue">
                  v{seleccionada.numero} ·{" "}
                  {fechaCorta(seleccionada.publicadaAt ?? seleccionada.createdAt)}
                </span>
              </div>
              <CardBody>
                <VistaPrevia version={seleccionada} />
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-[17px] font-semibold text-grafito">
                  Indicaciones para el cliente
                </h2>
              </CardHeader>
              <CardBody>
                <p className="text-sm leading-relaxed text-grafito-suave">
                  {seleccionada.indicaciones || entregable.indicaciones || "Sin indicaciones."}
                </p>
              </CardBody>
            </Card>
          </div>

          <div className="flex flex-col gap-6">
            <Card>
              <CardHeader>
                <h2 className="text-[17px] font-semibold text-grafito">Estado</h2>
              </CardHeader>
              <CardBody className="flex flex-col gap-3">
                <div>
                  <EstadoVersionBadge estado={seleccionada.estado} />
                </div>
                <p className="text-sm text-grafito-suave">
                  {descripcionEstado(seleccionada.estado, esBorrador)}
                </p>
              </CardBody>
            </Card>

            {decisionSeleccionada && (
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <MessageSquareText size={16} strokeWidth={2} className="text-grafito-suave" />
                    <h2 className="text-[17px] font-semibold text-grafito">
                      Devolución del cliente
                    </h2>
                  </div>
                </CardHeader>
                <CardBody className="flex flex-col gap-3">
                  <p className="rounded-control bg-lavanda-palida/60 p-3 text-sm leading-relaxed text-grafito">
                    “{decisionSeleccionada.comentario}”
                  </p>
                  <div className="flex items-center gap-2 text-xs text-grafito-tenue">
                    <Avatar
                      nombre={decisionSeleccionada.autor}
                      id={decisionSeleccionada.autor}
                      size="sm"
                    />
                    <span className="font-medium text-grafito-suave">
                      {decisionSeleccionada.autor}
                    </span>
                    <span>· {fechaRelativa(decisionSeleccionada.fecha)}</span>
                  </div>
                </CardBody>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Historial de versiones */}
      <Card className="mt-6">
        <CardHeader>
          <h2 className="text-[17px] font-semibold text-grafito">
            Historial de versiones
          </h2>
        </CardHeader>
        <div>
          {versionesOrdenadas.map((v) => {
            const dec = data.decisiones.find((d) => d.versionId === v.id);
            return (
              <div
                key={v.id}
                className="flex items-center gap-3 border-b border-gris-perla px-5 py-4 last:border-0"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-lavanda-palida text-sm font-bold text-grafito">
                  v{v.numero}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <EstadoVersionBadge estado={v.estado} />
                    <span className="text-xs text-grafito-tenue">
                      {v.estado === "borrador"
                        ? `Creada ${fechaRelativa(v.createdAt)}`
                        : `Publicada ${fechaCorta(v.publicadaAt ?? v.createdAt)}`}
                    </span>
                  </div>
                  {dec && (
                    <p className="mt-1 truncate text-sm text-grafito-suave">
                      {dec.autor}: {dec.comentario || (dec.tipo === "aprobado" ? "Aprobada" : "Cambios solicitados")}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setVersionSeleccionada(v.id)}
                  className="shrink-0 text-sm font-semibold text-grafito underline-offset-2 hover:underline"
                >
                  Ver
                </button>
              </div>
            );
          })}
        </div>
      </Card>

      <EntregableForm
        open={formAbierto}
        onClose={() => setFormAbierto(false)}
        entregable={entregable}
        onPublicado={(e) => setPublicado(e)}
        onBorradorGuardado={() => {}}
      />
      <CompartirDialog
        open={!!publicado}
        onClose={() => setPublicado(null)}
        entregable={publicado}
      />
    </>
  );
}

function estadoDot(v: Version): string {
  switch (v.estado) {
    case "pendiente":
      return "bg-[#7B8CDE]";
    case "cambios":
      return "bg-[#B79BE0]";
    case "aprobado":
      return "bg-[#5FA97C]";
    default:
      return "bg-grafito-tenue";
  }
}

function descripcionEstado(estado: Version["estado"], esBorrador: boolean): string {
  switch (estado) {
    case "pendiente":
      return "Esta versión espera la decisión del cliente.";
    case "cambios":
      return "El cliente pidió cambios. Publicá una nueva versión para continuar.";
    case "aprobado":
      return "Esta versión fue aprobada por el cliente.";
    case "borrador":
      return esBorrador
        ? "Borrador sin publicar. Tu cliente todavía no puede verlo."
        : "Borrador.";
  }
}
