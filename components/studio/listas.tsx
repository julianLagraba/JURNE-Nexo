"use client";

import Link from "next/link";
import {
  ChevronRight,
  Clock,
  MessageSquareText,
  CheckCircle2,
  FileText,
  Pencil,
  type LucideIcon,
} from "lucide-react";
import type { Entregable, EstadoVersion, Proyecto, Cliente } from "@/lib/types";
import { useNexo } from "@/lib/store";
import {
  estadoEntregable,
  versionActual,
  entregablesDeProyecto,
} from "@/lib/selectors";
import { fechaRelativa } from "@/lib/format";
import { EstadoVersionBadge, EstadoProyectoBadge, EstadoInvitacionBadge } from "@/components/EstadoBadge";
import { Avatar } from "@/components/ui/Avatar";

export function ListaCabecera({
  columnas,
}: {
  columnas: string[];
}) {
  return (
    <div className="hidden grid-cols-[1fr_auto] gap-4 border-b border-gris-perla bg-lavanda-palida/40 px-5 py-2.5 sm:grid md:grid-cols-[2fr_1fr_auto]">
      {columnas.map((c, i) => (
        <span
          key={c}
          className={`text-xs font-semibold uppercase tracking-wide text-grafito-tenue ${
            i === 0 ? "col-start-1" : ""
          }`}
        >
          {c}
        </span>
      ))}
    </div>
  );
}

const accionInfo: Record<EstadoVersion, { label: string; icon: LucideIcon; className: string }> = {
  pendiente: { label: "Esperando decisión", icon: Clock, className: "text-grafito-suave" },
  cambios: { label: "Devolución recibida", icon: MessageSquareText, className: "text-grafito-suave" },
  aprobado: { label: "Aprobado", icon: CheckCircle2, className: "text-grafito-suave" },
  borrador: { label: "Borrador sin publicar", icon: FileText, className: "text-grafito-suave" },
};

export function BotonEditar({
  onEditar,
}: {
  onEditar?: () => void;
}) {
  if (!onEditar) return null;
  return (
    <button
      type="button"
      aria-label="Editar"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onEditar();
      }}
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control text-grafito-tenue transition-colors hover:bg-lavanda-pastel hover:text-grafito"
    >
      <Pencil size={15} strokeWidth={2} />
    </button>
  );
}

export function FilaProyecto({
  proyecto,
  onEditar,
}: {
  proyecto: Proyecto;
  onEditar?: () => void;
}) {
  const { data } = useNexo();
  const cliente = data.clientes.find((c) => c.id === proyecto.clienteId);
  const cantidad = entregablesDeProyecto(data, proyecto.id).length;

  return (
    <Link
      href={`/estudio/proyectos/${proyecto.id}`}
      className="group flex items-center gap-3 border-b border-gris-perla px-4 py-4 transition-colors last:border-0 hover:bg-lavanda-palida/40 sm:px-5"
    >
      {cliente && <Avatar nombre={cliente.empresa} id={cliente.id} size="md" />}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[15px] font-semibold text-grafito">
            {proyecto.nombre}
          </p>
          <span className="sm:hidden">
            <EstadoProyectoBadge estado={proyecto.estado} />
          </span>
        </div>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-grafito-suave">
          <span className="truncate">{cliente?.empresa ?? "Sin cliente"}</span>
          <span aria-hidden="true">·</span>
          <span>
            {cantidad} {cantidad === 1 ? "entregable" : "entregables"}
          </span>
          <span aria-hidden="true">·</span>
          <span>Act. {fechaRelativa(proyecto.updatedAt)}</span>
        </div>
      </div>
      <span className="hidden sm:block">
        <EstadoProyectoBadge estado={proyecto.estado} />
      </span>
      <BotonEditar onEditar={onEditar} />
      <ChevronRight
        size={18}
        strokeWidth={2}
        className="shrink-0 text-grafito-tenue transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}

export function FilaEntregable({ entregable }: { entregable: Entregable }) {
  const { data } = useNexo();
  const proyecto = data.proyectos.find((p) => p.id === entregable.proyectoId);
  const estado = estadoEntregable(entregable);
  const version = versionActual(entregable);
  const info = accionInfo[estado];

  return (
    <Link
      href={`/estudio/entregables/${entregable.id}`}
      className="group flex items-center gap-3 border-b border-gris-perla px-4 py-4 transition-colors last:border-0 hover:bg-lavanda-palida/40 sm:px-5"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[15px] font-semibold text-grafito">
            {entregable.nombre}
          </p>
          <span className="sm:hidden">
            <EstadoVersionBadge estado={estado} />
          </span>
        </div>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-grafito-suave">
          <span className="truncate">{proyecto?.nombre ?? "Sin proyecto"}</span>
          {version && (
            <>
              <span aria-hidden="true">·</span>
              <span>v{version.numero}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{fechaRelativa(entregable.updatedAt)}</span>
        </div>
      </div>
      <div className="hidden items-center gap-1.5 text-xs font-medium text-grafito-suave sm:flex">
        <info.icon size={14} strokeWidth={2} className={info.className} />
        {info.label}
      </div>
      <span className="hidden sm:block">
        <EstadoVersionBadge estado={estado} />
      </span>
      <ChevronRight
        size={18}
        strokeWidth={2}
        className="shrink-0 text-grafito-tenue transition-transform group-hover:translate-x-0.5"
      />
    </Link>
  );
}

export function FilaCliente({
  cliente,
  onEditar,
}: {
  cliente: Cliente;
  onEditar?: () => void;
}) {
  const { data } = useNexo();
  const proyectos = data.proyectos.filter((p) => p.clienteId === cliente.id);

  return (
    <div className="flex items-center gap-3 border-b border-gris-perla px-4 py-4 transition-colors last:border-0 hover:bg-lavanda-palida/40 sm:px-5">
      <Avatar nombre={cliente.empresa} id={cliente.id} size="md" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[15px] font-semibold text-grafito">
            {cliente.nombre}
          </p>
          <span className="sm:hidden">
            <EstadoInvitacionBadge estado={cliente.estadoInvitacion} />
          </span>
        </div>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-grafito-suave">
          <span className="truncate">{cliente.empresa}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{cliente.email}</span>
          <span aria-hidden="true">·</span>
          <span>
            {proyectos.length} {proyectos.length === 1 ? "proyecto" : "proyectos"}
          </span>
        </div>
      </div>
      <span className="hidden sm:block">
        <EstadoInvitacionBadge estado={cliente.estadoInvitacion} />
      </span>
      <BotonEditar onEditar={onEditar} />
    </div>
  );
}
