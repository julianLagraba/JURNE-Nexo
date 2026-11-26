"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Clock,
  PackagePlus,
  Eye,
  Pencil,
  FolderKanban,
  CheckCircle2,
  MessageSquareText,
  Flag,
} from "lucide-react";
import { useNexo } from "@/lib/store";
import {
  entregablesDeProyecto,
  estadoEntregable,
  versionActual,
} from "@/lib/selectors";
import { fechaRelativa, fechaCorta } from "@/lib/format";
import { EstadoProyectoBadge, EstadoVersionBadge, IconoEvento } from "@/components/EstadoBadge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { Timeline } from "@/components/ui/Timeline";
import { EmptyState } from "@/components/ui/EmptyState";
import { Avatar } from "@/components/ui/Avatar";
import { FilaEntregable } from "@/components/studio/listas";
import { ProyectoForm } from "@/components/studio/ProyectoForm";
import { EntregableForm } from "@/components/studio/EntregableForm";
import { CompartirDialog } from "@/components/studio/CompartirDialog";
import type { Entregable } from "@/lib/types";

export default function ProyectoDetallePage({
  params,
}: {
  params: { id: string };
}) {
  const router = useRouter();
  const { data } = useNexo();
  const [tab, setTab] = useState("resumen");
  const [editarAbierto, setEditarAbierto] = useState(false);
  const [formAbierto, setFormAbierto] = useState(false);
  const [publicado, setPublicado] = useState<Entregable | null>(null);

  const proyecto = data.proyectos.find((p) => p.id === params.id);

  if (!proyecto) {
    return (
      <Card>
        <CardBody>
          <EmptyState
            icon={<FolderKanban size={22} strokeWidth={2} />}
            title="Proyecto no encontrado"
            description="Este proyecto no existe o fue eliminado."
            action={
              <Button href="/estudio/proyectos" variant="secondary">
                Volver a proyectos
              </Button>
            }
          />
        </CardBody>
      </Card>
    );
  }

  const cliente = data.clientes.find((c) => c.id === proyecto.clienteId);
  const entregables = entregablesDeProyecto(data, proyecto.id);
  const eventos = data.eventos.filter((ev) => ev.proyectoId === proyecto.id);

  const pendiente = entregables
    .filter((e) => estadoEntregable(e) === "pendiente")
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))[0];
  const conCambios = entregables
    .filter((e) => estadoEntregable(e) === "cambios")
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))[0];

  const hitos = entregables
    .flatMap((e) =>
      e.versiones
        .filter((v) => v.estado !== "borrador")
        .map((v) => ({ entregable: e, version: v })),
    )
    .sort(
      (a, b) =>
        +new Date(b.version.publicadaAt ?? b.version.createdAt) -
        +new Date(a.version.publicadaAt ?? a.version.createdAt),
    );

  return (
    <>
      <button
        onClick={() => router.back()}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-grafito-suave transition-colors hover:text-grafito"
      >
        <ArrowLeft size={16} strokeWidth={2} /> Volver
      </button>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="titulo-editorial text-2xl sm:text-[30px] leading-tight">
              {proyecto.nombre}
            </h1>
            <EstadoProyectoBadge estado={proyecto.estado} />
          </div>
          {cliente && (
            <div className="mt-2 flex items-center gap-2 text-sm text-grafito-suave">
              <Avatar nombre={cliente.empresa} id={cliente.id} size="sm" />
              <span className="font-medium text-grafito">{cliente.empresa}</span>
              <span aria-hidden="true">·</span>
              <span>{cliente.nombre}</span>
            </div>
          )}
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <Button variant="outline" onClick={() => setEditarAbierto(true)}>
            <Pencil size={16} strokeWidth={2} />
            Editar
          </Button>
          <Button onClick={() => setFormAbierto(true)}>
            <PackagePlus size={16} strokeWidth={2} />
            Nuevo entregable
          </Button>
        </div>
      </div>

      <Tabs
        className="mb-5 max-w-full"
        active={tab}
        onChange={setTab}
        tabs={[
          { id: "resumen", label: "Resumen" },
          { id: "entregables", label: "Entregables", count: entregables.length },
          { id: "actividad", label: "Actividad" },
        ]}
      />

      {tab === "resumen" && (
        <div className="grid gap-6 lg:grid-cols-[7fr_5fr]">
          <div className="flex flex-col gap-6">
            <Card className="overflow-hidden">
              <div className="border-b border-gris-perla bg-lavanda-palida/50 px-5 py-4">
                <h2 className="text-[17px] font-semibold text-grafito">
                  Próxima decisión
                </h2>
              </div>
              <CardBody>
                {pendiente ? (
                  <DecisiónPendiente entregable={pendiente} />
                ) : conCambios ? (
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-lavanda-pastel text-grafito">
                      <MessageSquareText size={18} strokeWidth={2} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-semibold text-grafito">
                        {conCambios.nombre} · v{versionActual(conCambios)?.numero}
                      </p>
                      <p className="mt-1 text-sm text-grafito-suave">
                        Tu cliente pidió cambios. Revisá la devolución y publicá una
                        nueva versión.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          href={`/estudio/entregables/${conCambios.id}`}
                        >
                          Ver devolución
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-verde-suave text-grafito">
                      <CheckCircle2 size={18} strokeWidth={2} />
                    </span>
                    <div>
                      <p className="font-semibold text-grafito">
                        No hay decisiones pendientes
                      </p>
                      <p className="mt-1 text-sm text-grafito-suave">
                        {entregables.length === 0
                          ? "Creá un entregable para compartir con tu cliente."
                          : "Todas las versiones publicadas ya tienen una decisión."}
                      </p>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="text-[17px] font-semibold text-grafito">Descripción</h2>
              </CardHeader>
              <CardBody>
                <p className="text-sm leading-relaxed text-grafito-suave">
                  {proyecto.descripcion || "Sin descripción."}
                </p>
              </CardBody>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div>
                <h2 className="text-[17px] font-semibold text-grafito">Hitos</h2>
                <p className="text-sm text-grafito-suave">
                  Versiones publicadas en el proyecto.
                </p>
              </div>
              <Flag size={16} strokeWidth={2} className="text-grafito-tenue" />
            </CardHeader>
            {hitos.length === 0 ? (
              <CardBody>
                <p className="text-sm text-grafito-suave">
                  Todavía no hay versiones publicadas.
                </p>
              </CardBody>
            ) : (
              <div className="px-5 py-4">
                <Timeline
                  items={hitos.map(({ entregable, version }) => ({
                    id: version.id,
                    icon: <Flag size={15} strokeWidth={2} />,
                    titulo: `v${version.numero} · ${entregable.nombre}`,
                    detalle: undefined,
                    tiempo: fechaCorta(version.publicadaAt ?? version.createdAt),
                    href: `/estudio/entregables/${entregable.id}`,
                  }))}
                />
              </div>
            )}
          </Card>
        </div>
      )}

      {tab === "entregables" && (
        <Card>
          {entregables.length === 0 ? (
            <div className="p-5">
              <EmptyState
                icon={<PackagePlus size={22} strokeWidth={2} />}
                title="Sin entregables"
                description="Compartí el primer entregable con tu cliente."
                action={
                  <Button onClick={() => setFormAbierto(true)}>
                    <PackagePlus size={16} strokeWidth={2} />
                    Nuevo entregable
                  </Button>
                }
              />
            </div>
          ) : (
            <div>
              {entregables
                .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
                .map((e) => (
                  <FilaEntregable key={e.id} entregable={e} />
                ))}
            </div>
          )}
        </Card>
      )}

      {tab === "actividad" && (
        <Card>
          {eventos.length === 0 ? (
            <CardBody>
              <EmptyState
                icon={<Clock size={22} strokeWidth={2} />}
                title="Sin actividad"
                description="Todavía no hay eventos en este proyecto."
              />
            </CardBody>
          ) : (
            <CardBody>
              <Timeline
                items={eventos.map((ev) => ({
                  id: ev.id,
                  icon: <IconoEvento tipo={ev.tipo} />,
                  titulo: ev.titulo,
                  detalle: ev.detalle,
                  tiempo: fechaRelativa(ev.fecha),
                  href: ev.entregableId
                    ? `/estudio/entregables/${ev.entregableId}`
                    : undefined,
                }))}
              />
            </CardBody>
          )}
        </Card>
      )}

      <ProyectoForm
        open={editarAbierto}
        onClose={() => setEditarAbierto(false)}
        proyecto={proyecto}
      />
      <EntregableForm
        open={formAbierto}
        onClose={() => setFormAbierto(false)}
        proyectoIdPrecargado={proyecto.id}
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

function DecisiónPendiente({ entregable }: { entregable: Entregable }) {
  const { data } = useNexo();
  const version = versionActual(entregable);
  const proyecto = data.proyectos.find((p) => p.id === entregable.proyectoId);
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-azul-hielo text-grafito">
        <Clock size={18} strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold text-grafito">{entregable.nombre}</p>
          {version && <EstadoVersionBadge estado={version.estado} />}
        </div>
        <p className="mt-1 text-sm text-grafito-suave">
          {proyecto?.nombre} · v{version?.numero} · esperando decisión del cliente.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" href={`/estudio/entregables/${entregable.id}`}>
            Abrir detalle
          </Button>
          <Button
            size="sm"
            variant="outline"
            href={`/revision/${entregable.token}`}
          >
            <Eye size={15} strokeWidth={2} />
            Ver como cliente
          </Button>
        </div>
      </div>
    </div>
  );
}
