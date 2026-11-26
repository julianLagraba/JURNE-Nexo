"use client";

import Link from "next/link";
import {
  Clock,
  CheckCircle2,
  MessageSquareText,
  ChevronRight,
  FolderKanban,
  PartyPopper,
} from "lucide-react";
import { useNexo } from "@/lib/store";
import { estadoEntregable, versionActual } from "@/lib/selectors";
import { EstadoVersionBadge } from "@/components/EstadoBadge";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import type { Entregable } from "@/lib/types";

export default function PortalInicioPage() {
  const { data, config } = useNexo();
  const cliente = data.clientes.find((c) => c.id === config.clientePortalId);

  if (!cliente) {
    return (
      <EmptyState
        icon={<FolderKanban size={22} strokeWidth={2} />}
        title="No hay un cliente seleccionado"
        description="Elegí un cliente en el selector de arriba para ver sus proyectos."
      />
    );
  }

  const proyectos = data.proyectos.filter((p) => p.clienteId === cliente.id);
  const entregables = data.entregables.filter((e) =>
    proyectos.some((p) => p.id === e.proyectoId),
  );
  const enCurso = entregables
    .filter((e) => ["pendiente", "cambios"].includes(estadoEntregable(e)))
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="titulo-editorial text-2xl sm:text-[30px] leading-tight">
          Hola, {cliente.nombre.split(" ")[0]} 👋
        </h1>
        <p className="mt-1 text-sm text-grafito-suave">
          {cliente.empresa} · Tenés{" "}
          {enCurso.filter((e) => estadoEntregable(e) === "pendiente").length}{" "}
          {enCurso.filter((e) => estadoEntregable(e) === "pendiente").length === 1
            ? "revisión pendiente"
            : "revisiones pendientes"}.
        </p>
      </div>

      <section>
        <h2 className="mb-3 text-[17px] font-semibold text-grafito">
          Revisiones
        </h2>
        {enCurso.length === 0 ? (
          <EmptyState
            icon={<PartyPopper size={22} strokeWidth={2} />}
            title="Nada pendiente"
            description="No tenés revisiones esperando tu decisión."
          />
        ) : (
          <div className="flex flex-col gap-3">
            {enCurso.map((e) => (
              <TarjetaRevision key={e.id} entregable={e} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-[17px] font-semibold text-grafito">
          Mis proyectos
        </h2>
        <Card>
          {proyectos.length === 0 ? (
            <CardBody>
              <p className="text-sm text-grafito-suave">
                Todavía no tenés proyectos compartidos.
              </p>
            </CardBody>
          ) : (
            <div>
              {proyectos
                .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
                .map((p) => {
                  const count = entregables.filter((e) => e.proyectoId === p.id).length;
                  const pend = entregables.filter(
                    (e) => e.proyectoId === p.id && estadoEntregable(e) === "pendiente",
                  ).length;
                  return (
                    <Link
                      key={p.id}
                      href={`/portal/proyectos/${p.id}`}
                      className="group flex items-center gap-3 border-b border-gris-perla px-5 py-4 transition-colors last:border-0 hover:bg-lavanda-palida/40"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-lavanda-palida text-grafito">
                        <FolderKanban size={18} strokeWidth={2} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-grafito">{p.nombre}</p>
                        <p className="mt-0.5 text-sm text-grafito-suave">
                          {count} {count === 1 ? "entregable" : "entregables"}
                          {pend > 0 && ` · ${pend} por revisar`}
                        </p>
                      </div>
                      <ChevronRight
                        size={18}
                        strokeWidth={2}
                        className="text-grafito-tenue transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  );
                })}
            </div>
          )}
        </Card>
      </section>
    </div>
  );
}

function TarjetaRevision({ entregable }: { entregable: Entregable }) {
  const { data } = useNexo();
  const estado = estadoEntregable(entregable);
  const version = versionActual(entregable);
  const proyecto = data.proyectos.find((p) => p.id === entregable.proyectoId);

  const esPendiente = estado === "pendiente";

  return (
    <Card className="transition-shadow hover:shadow-pop">
      <CardBody className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-grafito">{entregable.nombre}</p>
            {version && (
              <span className="text-sm font-medium text-grafito-suave">
                · v{version.numero}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-sm text-grafito-suave">{proyecto?.nombre}</p>
          <div className="mt-2 flex items-center gap-2">
            <EstadoVersionBadge estado={estado} />
            {esPendiente ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-grafito-suave">
                <Clock size={12} strokeWidth={2} /> Requiere tu decisión
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-grafito-suave">
                <MessageSquareText size={12} strokeWidth={2} /> Esperando nueva versión
              </span>
            )}
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          {esPendiente ? (
            <Button href={`/revision/${entregable.token}`}>Revisar</Button>
          ) : (
            <Button variant="secondary" href={`/revision/${entregable.token}`}>
              Ver detalle
            </Button>
          )}
        </div>
      </CardBody>
    </Card>
  );
}
