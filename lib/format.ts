import type {
  EstadoVersion,
  EstadoProyecto,
  EstadoInvitacion,
  TipoDecision,
} from "./types";

// Fechas relativas y absolutas en español de Argentina.

const MESES = [
  "ene",
  "feb",
  "mar",
  "abr",
  "may",
  "jun",
  "jul",
  "ago",
  "sep",
  "oct",
  "nov",
  "dic",
];

export function fechaCorta(iso: string): string {
  const d = new Date(iso);
  return `${d.getDate()} ${MESES[d.getMonth()]} ${d.getFullYear()}`;
}

export function fechaHora(iso: string): string {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${fechaCorta(iso)} · ${hh}:${mm}`;
}

export function fechaRelativa(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.round(diff / 60000);
  if (min < 1) return "recién";
  if (min < 60) return `hace ${min} min`;
  const hs = Math.round(min / 60);
  if (hs < 24) return `hace ${hs} h`;
  const dias = Math.round(hs / 24);
  if (dias === 1) return "ayer";
  if (dias < 7) return `hace ${dias} días`;
  return fechaCorta(iso);
}

// Etiquetas y metadatos de estados.

export const ESTADO_VERSION_LABEL: Record<EstadoVersion, string> = {
  borrador: "Borrador",
  pendiente: "Pendiente de revisión",
  cambios: "Cambios solicitados",
  aprobado: "Aprobado",
};

export const ESTADO_PROYECTO_LABEL: Record<EstadoProyecto, string> = {
  activo: "Activo",
  pausado: "Pausado",
  finalizado: "Finalizado",
};

export const ESTADO_INVITACION_LABEL: Record<EstadoInvitacion, string> = {
  invitado: "Invitado",
  pendiente: "Invitación pendiente",
  "sin-invitar": "Sin invitar",
};

export const DECISION_LABEL: Record<TipoDecision, string> = {
  aprobado: "Aprobado",
  cambios: "Cambios solicitados",
};

// Jerarquía de estados de versión para determinar cuál es "vigente".
export function versionVigente(versiones: { numero: number; estado: EstadoVersion }[]) {
  const publicadas = versiones.filter((v) => v.estado !== "borrador");
  const orden: EstadoVersion[] = ["pendiente", "cambios", "aprobado", "borrador"];
  if (publicadas.length === 0) return null;
  return [...publicadas].sort(
    (a, b) => orden.indexOf(a.estado) - orden.indexOf(b.estado) || b.numero - a.numero,
  )[0] ?? null;
}
