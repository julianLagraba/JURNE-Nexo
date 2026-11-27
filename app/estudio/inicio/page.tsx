"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import {
  FolderKanban,
  Clock,
  MessageSquareText,
  CheckCircle2,
  PackagePlus,
  ArrowRight,
} from "lucide-react";
import { useNexo } from "@/lib/store";
import { estadoEntregable } from "@/lib/selectors";
import { PageHeader } from "@/components/studio/PageHeader";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Timeline } from "@/components/ui/Timeline";
import { IconoEvento } from "@/components/EstadoBadge";
import { fechaRelativa } from "@/lib/format";
import { FilaEntregable, FilaProyecto } from "@/components/studio/listas";
import { EmptyState } from "@/components/ui/EmptyState";
import { EntregableForm } from "@/components/studio/EntregableForm";
import { CompartirDialog } from "@/components/studio/CompartirDialog";
import type { Entregable } from "@/lib/types";

function Metrica({
  href,
  icon,
  valor,
  etiqueta,
}: {
  href: string;
  icon: ReactNode;
  valor: number;
  etiqueta: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-card border border-gris-perla bg-white p-5 shadow-card transition-all duration-150 hover:border-grafito/25 hover:shadow-pop"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-control bg-lavanda-palida text-grafito">
          {icon}
        </span>
        <ArrowRight
          size={16}
          strokeWidth={2}
          className="text-grafito-tenue transition-transform group-hover:translate-x-0.5"
        />
      </div>
      <p className="titulo-editorial mt-4 text-[28px] leading-none">{valor}</p>
      <p className="mt-1.5 text-sm text-grafito-suave">{etiqueta}</p>
    </Link>
  );
}

export default function InicioPage() {
  const { data } = useNexo();
  const [formAbierto, setFormAbierto] = useState(false);
  const [publicado, setPublicado] = useState<Entregable | null>(null);

  const proyectosActivos = data.proyectos.filter((p) => p.estado === "activo");
  const pendientes = data.entregables.filter(
    (e) => estadoEntregable(e) === "pendiente",
  );
  const cambios = data.entregables.filter(
    (e) => estadoEntregable(e) === "cambios",
  );
  const borradores = data.entregables.filter(
    (e) => estadoEntregable(e) === "borrador",
  );
  const aprobaciones = data.decisiones.filter((d) => d.tipo === "aprobado");

  const requierenAtencion = [...pendientes, ...cambios, ...borradores].sort(
    (a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt),
  );
  const proyectosRecientes = [...data.proyectos]
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
    .slice(0, 4);
  const actividad = data.eventos.slice(0, 5);

  return (
    <>
      <PageHeader
        titulo="Inicio"
        descripcion="Un vistazo a lo que está en juego: qué espera decisión y qué acaba de aprobarse."
        acciones={
          <Button onClick={() => setFormAbierto(true)}>
            <PackagePlus size={16} strokeWidth={2} />
            Nuevo entregable
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Metrica
          href="/estudio/proyectos?estado=activo"
          icon={<FolderKanban size={18} strokeWidth={2} />}
          valor={proyectosActivos.length}
          etiqueta="Proyectos activos"
        />
        <Metrica
          href="/estudio/entregables?estado=pendiente"
          icon={<Clock size={18} strokeWidth={2} />}
          valor={pendientes.length}
          etiqueta="Pendientes de revisión"
        />
        <Metrica
          href="/estudio/entregables?estado=cambios"
          icon={<MessageSquareText size={18} strokeWidth={2} />}
          valor={cambios.length}
          etiqueta="Cambios solicitados"
        />
        <Metrica
          href="/estudio/actividad"
          icon={<CheckCircle2 size={18} strokeWidth={2} />}
          valor={aprobaciones.length}
          etiqueta="Aprobaciones registradas"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <h2 className="text-[17px] font-semibold text-grafito">
                Requieren atención
              </h2>
              <p className="text-sm text-grafito-suave">
                Entregables que esperan una decisión o necesitan una acción del estudio.
              </p>
            </div>
          </CardHeader>
          {requierenAtencion.length === 0 ? (
            <CardBody>
              <EmptyState
                icon={<CheckCircle2 size={22} strokeWidth={2} />}
                title="Todo al día"
                description="No hay entregables esperando atención."
              />
            </CardBody>
          ) : (
            <div>
              {requierenAtencion.slice(0, 4).map((e) => (
                <FilaEntregable key={e.id} entregable={e} />
              ))}
            </div>
          )}
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h2 className="text-[17px] font-semibold text-grafito">
                Proyectos recientes
              </h2>
              <p className="text-sm text-grafito-suave">Última actividad registrada.</p>
            </div>
            <Link
              href="/estudio/proyectos"
              className="text-sm font-semibold text-grafito underline-offset-2 hover:underline"
            >
              Ver todos
            </Link>
          </CardHeader>
          <div>
            {proyectosRecientes.map((p) => (
              <FilaProyecto key={p.id} proyecto={p} />
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <div>
            <h2 className="text-[17px] font-semibold text-grafito">Actividad</h2>
            <p className="text-sm text-grafito-suave">
              Publicaciones, versiones y decisiones recientes.
            </p>
          </div>
          <Link
            href="/estudio/actividad"
            className="text-sm font-semibold text-grafito underline-offset-2 hover:underline"
          >
            Ver actividad
          </Link>
        </CardHeader>
        <CardBody>
          <Timeline
            items={actividad.map((ev) => ({
              id: ev.id,
              icon: <IconoEvento tipo={ev.tipo} />,
              titulo: ev.titulo,
              detalle: ev.detalle,
              tiempo: fechaRelativa(ev.fecha),
              href: ev.entregableId
                ? `/estudio/entregables/${ev.entregableId}`
                : ev.proyectoId
                  ? `/estudio/proyectos/${ev.proyectoId}`
                  : undefined,
            }))}
          />
        </CardBody>
      </Card>

      <EntregableForm
        open={formAbierto}
        onClose={() => setFormAbierto(false)}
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
