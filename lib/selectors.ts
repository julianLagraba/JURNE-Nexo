import type {
  DatosNexo,
  Entregable,
  Version,
  EstadoVersion,
  EstadoProyecto,
  Proyecto,
} from "./types";

// Selección de la versión vigente de un entregable.
// Prioridad: pendiente > cambios > aprobado, y dentro del mismo estado, la más reciente.
const PRIORIDAD: Record<EstadoVersion, number> = {
  pendiente: 0,
  cambios: 1,
  aprobado: 2,
  borrador: 3,
};

export function versionActual(entregable: Entregable): Version | null {
  const publicadas = entregable.versiones.filter((v) => v.estado !== "borrador");
  const pool = publicadas.length ? publicadas : entregable.versiones;
  if (pool.length === 0) return null;
  return [...pool].sort(
    (a, b) => PRIORIDAD[a.estado] - PRIORIDAD[b.estado] || b.numero - a.numero,
  )[0];
}

export function estadoEntregable(entregable: Entregable): EstadoVersion {
  return versionActual(entregable)?.estado ?? "borrador";
}

export function ultimaVersion(entregable: Entregable): Version | null {
  return [...entregable.versiones].sort((a, b) => b.numero - a.numero)[0] ?? null;
}

export function entregablesDeProyecto(
  data: DatosNexo,
  proyectoId: string,
): Entregable[] {
  return data.entregables.filter((e) => e.proyectoId === proyectoId);
}

export function proyectoDe(data: DatosNexo, id: string): Proyecto | undefined {
  return data.proyectos.find((p) => p.id === id);
}

export function clienteDe(data: DatosNexo, id: string) {
  return data.clientes.find((c) => c.id === id);
}

export function entregableDe(data: DatosNexo, id: string): Entregable | undefined {
  return data.entregables.find((e) => e.id === id);
}

export function entregablePorToken(
  data: DatosNexo,
  token: string,
): Entregable | undefined {
  return data.entregables.find((e) => e.token === token);
}

// Estado general del proyecto, derivado de sus entregables.
export function estadoProyecto(
  proyecto: Proyecto,
  entregables: Entregable[],
): EstadoProyecto {
  if (proyecto.estado === "finalizado" || proyecto.estado === "pausado") {
    return proyecto.estado;
  }
  const estados = entregables.map(estadoEntregable);
  if (estados.some((e) => e === "pendiente")) return "activo";
  if (estados.length === 0) return "activo";
  return "activo";
}

export interface ResumenEntregables {
  total: number;
  pendientes: number;
  cambios: number;
  aprobados: number;
  borradores: number;
}

export function resumenEntregables(entregables: Entregable[]): ResumenEntregables {
  const r: ResumenEntregables = {
    total: entregables.length,
    pendientes: 0,
    cambios: 0,
    aprobados: 0,
    borradores: 0,
  };
  for (const e of entregables) {
    const s = estadoEntregable(e);
    if (s === "pendiente") r.pendientes++;
    else if (s === "cambios") r.cambios++;
    else if (s === "aprobado") r.aprobados++;
    else r.borradores++;
  }
  return r;
}
