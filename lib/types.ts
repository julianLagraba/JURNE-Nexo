// Entidades mínimas de NEXO.

export type RolIntegrante = "propietario" | "editor";

export interface Integrante {
  id: string;
  nombre: string;
  email: string;
  rol: RolIntegrante;
}

export interface Estudio {
  id: string;
  nombre: string;
  integrantes: Integrante[];
}

export type EstadoInvitacion = "invitado" | "pendiente" | "sin-invitar";

export interface Cliente {
  id: string;
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  rol: string;
  estadoInvitacion: EstadoInvitacion;
}

export type EstadoProyecto = "activo" | "pausado" | "finalizado";

export interface Proyecto {
  id: string;
  nombre: string;
  clienteId: string;
  descripcion: string;
  estado: EstadoProyecto;
  createdAt: string;
  updatedAt: string;
}

export type TipoContenido = "archivo" | "enlace";

export interface ContenidoVersion {
  tipo: TipoContenido;
  nombreArchivo?: string;
  extension?: string;
  url?: string;
  descripcion?: string;
}

export type EstadoVersion = "borrador" | "pendiente" | "cambios" | "aprobado";

export interface Version {
  id: string;
  numero: number;
  contenido: ContenidoVersion;
  indicaciones?: string;
  estado: EstadoVersion;
  createdAt: string;
  publicadaAt?: string;
}

export type TipoDecision = "aprobado" | "cambios";

export interface Decision {
  id: string;
  versionId: string;
  entregableId: string;
  tipo: TipoDecision;
  comentario?: string;
  autor: string;
  fecha: string;
}

export interface Entregable {
  id: string;
  proyectoId: string;
  nombre: string;
  indicaciones: string;
  token: string;
  createdAt: string;
  updatedAt: string;
  versiones: Version[];
}

export type TipoEvento =
  | "proyecto-creado"
  | "cliente-invitado"
  | "entrega-creada"
  | "version-publicada"
  | "aprobacion"
  | "cambios";

export interface EventoActividad {
  id: string;
  tipo: TipoEvento;
  titulo: string;
  detalle?: string;
  fecha: string;
  proyectoId?: string;
  entregableId?: string;
  clienteId?: string;
  versionNumero?: number;
}

export interface DatosNexo {
  estudio: Estudio;
  clientes: Cliente[];
  proyectos: Proyecto[];
  entregables: Entregable[];
  decisiones: Decision[];
  eventos: EventoActividad[];
}

export interface Configuracion {
  nombreEspacio: string;
  nombrePerfil: string;
  emailPerfil: string;
  clientePortalId: string | null;
}

export interface EstadoNexo {
  data: DatosNexo;
  config: Configuracion;
}

export type Accion =
  | { type: "HYDRATE"; payload: EstadoNexo }
  | { type: "CREAR_PROYECTO"; payload: Proyecto }
  | { type: "EDITAR_PROYECTO"; payload: Proyecto }
  | { type: "CREAR_CLIENTE"; payload: Cliente }
  | { type: "EDITAR_CLIENTE"; payload: Cliente }
  | {
      type: "GUARDAR_ENTREGABLE";
      payload: { entregable: Entregable; publicar: boolean };
    }
  | {
      type: "APROBAR_VERSION";
      payload: { entregableId: string; versionId: string; autor: string };
    }
  | {
      type: "SOLICITAR_CAMBIOS";
      payload: {
        entregableId: string;
        versionId: string;
        autor: string;
        comentario: string;
      };
    }
  | { type: "SELECCIONAR_CLIENTE_PORTAL"; payload: { clienteId: string | null } }
  | { type: "GUARDAR_CONFIGURACION"; payload: Partial<Configuracion> }
  | { type: "RESTABLECER_DEMO" };
