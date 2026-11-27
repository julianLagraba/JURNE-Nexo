import {
  CheckCircle2,
  Clock,
  FileText,
  MessageSquareText,
  PauseCircle,
  Send,
  UserPlus,
  Plus,
  type LucideIcon,
} from "lucide-react";
import type {
  EstadoVersion,
  EstadoProyecto,
  EstadoInvitacion,
  TipoEvento,
} from "@/lib/types";
import {
  ESTADO_VERSION_LABEL,
  ESTADO_PROYECTO_LABEL,
  ESTADO_INVITACION_LABEL,
} from "@/lib/format";
import { Badge } from "@/components/ui/Badge";

type Variante = "gris" | "azul" | "lavanda" | "verde" | "ambar" | "grafito";

const iconoVersion: Record<EstadoVersion, LucideIcon> = {
  borrador: FileText,
  pendiente: Clock,
  cambios: MessageSquareText,
  aprobado: CheckCircle2,
};

const varianteVersion: Record<EstadoVersion, Variante> = {
  borrador: "gris",
  pendiente: "azul",
  cambios: "lavanda",
  aprobado: "verde",
};

export function EstadoVersionBadge({ estado }: { estado: EstadoVersion }) {
  const Icon = iconoVersion[estado];
  return (
    <Badge variant={varianteVersion[estado]}>
      <Icon size={12} strokeWidth={2.25} aria-hidden="true" />
      {ESTADO_VERSION_LABEL[estado]}
    </Badge>
  );
}

const varianteProyecto: Record<EstadoProyecto, Variante> = {
  activo: "verde",
  pausado: "ambar",
  finalizado: "gris",
};

const iconoProyecto: Record<EstadoProyecto, LucideIcon> = {
  activo: CheckCircle2,
  pausado: PauseCircle,
  finalizado: CheckCircle2,
};

export function EstadoProyectoBadge({ estado }: { estado: EstadoProyecto }) {
  const Icon = iconoProyecto[estado];
  return (
    <Badge variant={varianteProyecto[estado]} dot>
      {ESTADO_PROYECTO_LABEL[estado]}
    </Badge>
  );
}

const varianteInvitacion: Record<EstadoInvitacion, Variante> = {
  invitado: "verde",
  pendiente: "ambar",
  "sin-invitar": "gris",
};

export function EstadoInvitacionBadge({ estado }: { estado: EstadoInvitacion }) {
  return (
    <Badge variant={varianteInvitacion[estado]} dot>
      {ESTADO_INVITACION_LABEL[estado]}
    </Badge>
  );
}

const iconoEvento: Record<TipoEvento, LucideIcon> = {
  "proyecto-creado": Plus,
  "cliente-invitado": UserPlus,
  "entrega-creada": FileText,
  "version-publicada": Send,
  aprobacion: CheckCircle2,
  cambios: MessageSquareText,
};

export function IconoEvento({ tipo }: { tipo: TipoEvento }) {
  const Icon = iconoEvento[tipo];
  return <Icon size={16} strokeWidth={2} aria-hidden="true" />;
}
