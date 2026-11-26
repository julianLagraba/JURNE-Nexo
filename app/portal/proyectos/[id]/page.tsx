"use client";

import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  CheckCircle2,
  MessageSquareText,
  ChevronRight,
} from "lucide-react";
import { useNexo } from "@/lib/store";
import { estadoEntregable, versionActual } from "@/lib/selectors";
import { fechaRelativa } from "@/lib/format";
import { EstadoVersionBadge, EstadoProyectoBadge, IconoEvento } from "@/components/EstadoBadge";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Timeline } from "@/components/ui/Timeline";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function PortalProyectoPage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { data, config } = useNexo();

  const proyecto = data.proyectos.find((p) => p.id === params.id);
  const cliente = data.clientes.find((c) => c.id === config.clientePortalId);

  if (!proyecto || !cliente || proyecto.clienteId !== cliente.id) {
    return (
      <EmptyState
        icon={<Clock size={22} strokeWidth={2} />}
        title="Proyecto no disponible"
        description="Este proyecto no está compartido con el cliente seleccionado."
        action={
          <Button href="/portal" variant="secondary">
            Volver a mis proyectos
          </Button>
        }
      />
    );
  }

  const entregables = data.entregables
    .filter((e) => e.proyectoId === proyecto.id)
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
  const eventos = data.eventos.filter((ev) => ev.proyectoId === proyecto.id);

  const pendiente = entregables.filter(
    (e) => estadoEntregable(e) === "pendiente",
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-grafito-suave transition-colors hover:text-grafito"
      >
        <ArrowLeft size={16} strokeWidth={2} /> Mis proyectos
      </button>

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="titulo-editorial text-2xl sm:text-[30px] leading-tight">
            {proyecto.nombre}
          </h1>
          <EstadoProyectoBadge estado={proyecto.estado} />
        </div>
        {proyecto.descripcion && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-grafito-suave">
            {proyecto.descripcion}
          </p>
        )}
      </div>

      {pendiente > 0 && (
        <div className="rounded-panel border border-azul-hielo bg-azul-hielo/40 px-5 py-4">
          <div className="flex items-center gap-2 text-grafito">
            <Clock size={16} strokeWidth={2} />
            <p className="text-sm font-semibold">
              Tenés {pendiente} {pendiente === 1 ? "entregable" : "entregables"} por revisar.
            </p>
          </div>
        </div>
      )}

      <section>
        <h2 className="mb-3 text-[17px] font-semibold text-grafito">
          Entregables compartidos
        </h2>
        <Card>
          {entregables.length === 0 ? (
            <CardBody>
              <p className="text-sm text-grafito-suave">
                Todavía no hay entregables en este proyecto.
              </p>
            </CardBody>
          ) : (
            <div>
              {entregables.map((e) => {
                const estado = estadoEntregable(e);
                const version = versionActual(e);
                return (
                  <div
                    key={e.id}
                    className="flex items-center gap-3 border-b border-gris-perla px-5 py-4 last:border-0"
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-control",
                        estado === "pendiente"
                          ? "bg-azul-hielo text-grafito"
                          : estado === "aprobado"
                            ? "bg-verde-suave text-grafito"
                            : estado === "cambios"
                              ? "bg-lavanda-pastel text-grafito"
                              : "bg-gris-perla text-grafito",
                      )}
                    >
                      {estado === "pendiente" ? (
                        <Clock size={18} strokeWidth={2} />
                      ) : estado === "aprobado" ? (
                        <CheckCircle2 size={18} strokeWidth={2} />
                      ) : estado === "cambios" ? (
                        <MessageSquareText size={18} strokeWidth={2} />
                      ) : (
                        <Clock size={18} strokeWidth={2} />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-grafito">{e.nombre}</p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2">
                        {version && (
                          <span className="text-sm text-grafito-suave">v{version.numero}</span>
                        )}
                        <EstadoVersionBadge estado={estado} />
                      </div>
                    </div>
                    {estado === "pendiente" && (
                      <Button size="sm" href={`/revision/${e.token}`}>
                        Revisar
                      </Button>
                    )}
                    {estado !== "pendiente" && (
                      <Button
                        size="sm"
                        variant="secondary"
                        href={`/revision/${e.token}`}
                      >
                        Ver
                      </Button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </section>

      <section>
        <h2 className="mb-3 text-[17px] font-semibold text-grafito">Actividad</h2>
        <Card>
          {eventos.length === 0 ? (
            <CardBody>
              <p className="text-sm text-grafito-suave">Sin actividad reciente.</p>
            </CardBody>
          ) : (
            <CardBody>
              <Timeline
                items={eventos.slice(0, 6).map((ev) => ({
                  id: ev.id,
                  icon: <IconoEvento tipo={ev.tipo} />,
                  titulo: ev.titulo,
                  detalle: ev.detalle,
                  tiempo: fechaRelativa(ev.fecha),
                }))}
              />
            </CardBody>
          )}
        </Card>
      </section>
    </div>
  );
}
