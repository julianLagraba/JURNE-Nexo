"use client";

import { useState } from "react";
import { Activity } from "lucide-react";
import { useNexo } from "@/lib/store";
import { fechaRelativa } from "@/lib/format";
import { PageHeader } from "@/components/studio/PageHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { Select } from "@/components/ui/Input";
import { Timeline } from "@/components/ui/Timeline";
import { EmptyState } from "@/components/ui/EmptyState";
import { IconoEvento } from "@/components/EstadoBadge";

const tipos = [
  { id: "todos", label: "Toda la actividad" },
  { id: "version-publicada", label: "Publicaciones" },
  { id: "aprobacion", label: "Aprobaciones" },
  { id: "cambios", label: "Cambios solicitados" },
  { id: "entrega-creada", label: "Borradores" },
  { id: "proyecto-creado", label: "Proyectos" },
  { id: "cliente-invitado", label: "Invitaciones" },
];

export default function ActividadPage() {
  const { data } = useNexo();
  const [filtro, setFiltro] = useState("todos");

  const eventos = data.eventos
    .filter((ev) => (filtro === "todos" ? true : ev.tipo === filtro))
    .sort((a, b) => +new Date(b.fecha) - +new Date(a.fecha));

  return (
    <>
      <PageHeader
        titulo="Actividad"
        descripcion="Publicaciones, versiones y decisiones en orden cronológico."
      />

      <div className="mb-4 flex items-center justify-end">
        <Select
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          aria-label="Filtrar actividad"
          className="sm:w-64"
        >
          {tipos.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </Select>
      </div>

      <Card>
        {eventos.length === 0 ? (
          <CardBody>
            <EmptyState
              icon={<Activity size={22} strokeWidth={2} />}
              title="Sin actividad"
              description="No hay eventos que coincidan con este filtro."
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
                  : ev.proyectoId
                    ? `/estudio/proyectos/${ev.proyectoId}`
                    : undefined,
              }))}
            />
          </CardBody>
        )}
      </Card>
    </>
  );
}
