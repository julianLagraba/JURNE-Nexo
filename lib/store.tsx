"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import type {
  Accion,
  Cliente,
  Configuracion,
  DatosNexo,
  Entregable,
  EstadoNexo,
  Proyecto,
} from "./types";
import { datosIniciales, configuracionInicial } from "./seed";
import { uid } from "./utils";

const STORAGE_KEY = "nexo-demo-v1";

const estadoInicial: EstadoNexo = {
  data: datosIniciales(),
  config: configuracionInicial(),
};

function ahora(): string {
  return new Date().toISOString();
}

function conEvento(data: DatosNexo, evento: DatosNexo["eventos"][number]): DatosNexo {
  return { ...data, eventos: [evento, ...data.eventos] };
}

function touchEntregable(data: DatosNexo, entregableId: string): DatosNexo {
  return {
    ...data,
    entregables: data.entregables.map((e) =>
      e.id === entregableId ? { ...e, updatedAt: ahora() } : e,
    ),
  };
}

function touchProyecto(data: DatosNexo, proyectoId: string | undefined): DatosNexo {
  if (!proyectoId) return data;
  return {
    ...data,
    proyectos: data.proyectos.map((p) =>
      p.id === proyectoId ? { ...p, updatedAt: ahora() } : p,
    ),
  };
}

function reducer(state: EstadoNexo, action: Accion): EstadoNexo {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;

    case "CREAR_PROYECTO": {
      const p = action.payload;
      const data: DatosNexo = conEvento(
        { ...state.data, proyectos: [p, ...state.data.proyectos] },
        {
          id: uid("ev"),
          tipo: "proyecto-creado",
          titulo: "Proyecto creado",
          detalle: p.nombre,
          fecha: p.createdAt,
          proyectoId: p.id,
          clienteId: p.clienteId,
        },
      );
      return { ...state, data };
    }

    case "EDITAR_PROYECTO": {
      const p = action.payload;
      return {
        ...state,
        data: {
          ...state.data,
          proyectos: state.data.proyectos.map((x) => (x.id === p.id ? p : x)),
        },
      };
    }

    case "CREAR_CLIENTE": {
      const c = action.payload;
      return {
        ...state,
        data: { ...state.data, clientes: [...state.data.clientes, c] },
      };
    }

    case "EDITAR_CLIENTE": {
      const c = action.payload;
      return {
        ...state,
        data: {
          ...state.data,
          clientes: state.data.clientes.map((x) => (x.id === c.id ? c : x)),
        },
      };
    }

    case "GUARDAR_ENTREGABLE": {
      const { entregable, publicar } = action.payload;
      const existe = state.data.entregables.some((e) => e.id === entregable.id);
      const entregables = existe
        ? state.data.entregables.map((e) => (e.id === entregable.id ? entregable : e))
        : [entregable, ...state.data.entregables];

      const version = [...entregable.versiones].sort(
        (a, b) => b.numero - a.numero,
      )[0];

      let data: DatosNexo = {
        ...state.data,
        entregables,
      };

      if (publicar && version) {
        data = conEvento(touchProyecto(data, entregable.proyectoId), {
          id: uid("ev"),
          tipo: "version-publicada",
          titulo: "Versión publicada",
          detalle: `${entregable.nombre} · v${version.numero}`,
          fecha: ahora(),
          proyectoId: entregable.proyectoId,
          entregableId: entregable.id,
          versionNumero: version.numero,
        });
      } else if (!existe) {
        data = conEvento(data, {
          id: uid("ev"),
          tipo: "entrega-creada",
          titulo: "Borrador guardado",
          detalle: entregable.nombre,
          fecha: ahora(),
          proyectoId: entregable.proyectoId,
          entregableId: entregable.id,
        });
      }

      return { ...state, data };
    }

    case "APROBAR_VERSION": {
      const { entregableId, versionId, autor } = action.payload;
      const e = state.data.entregables.find((x) => x.id === entregableId);
      const v = e?.versiones.find((x) => x.id === versionId);
      if (!e || !v || v.estado === "aprobado" || v.estado === "cambios") {
        return state; // evita decisiones duplicadas
      }

      let data: DatosNexo = {
        ...state.data,
        entregables: state.data.entregables.map((x) =>
          x.id === entregableId
            ? {
                ...x,
                versiones: x.versiones.map((vv) =>
                  vv.id === versionId ? { ...vv, estado: "aprobado" } : vv,
                ),
              }
            : x,
        ),
      };

      data = {
        ...data,
        decisiones: [
          {
            id: uid("dec"),
            versionId,
            entregableId,
            tipo: "aprobado",
            autor,
            fecha: ahora(),
          },
          ...data.decisiones,
        ],
      };

      data = conEvento(touchEntregable(touchProyecto(data, e.proyectoId), entregableId), {
        id: uid("ev"),
        tipo: "aprobacion",
        titulo: "Aprobación registrada",
        detalle: `${e.nombre} · v${v.numero}`,
        fecha: ahora(),
        proyectoId: e.proyectoId,
        entregableId,
        versionNumero: v.numero,
      });

      return { ...state, data };
    }

    case "SOLICITAR_CAMBIOS": {
      const { entregableId, versionId, autor, comentario } = action.payload;
      const e = state.data.entregables.find((x) => x.id === entregableId);
      const v = e?.versiones.find((x) => x.id === versionId);
      if (!e || !v || v.estado === "aprobado" || v.estado === "cambios") {
        return state; // evita registros duplicados
      }

      let data: DatosNexo = {
        ...state.data,
        entregables: state.data.entregables.map((x) =>
          x.id === entregableId
            ? {
                ...x,
                versiones: x.versiones.map((vv) =>
                  vv.id === versionId ? { ...vv, estado: "cambios" } : vv,
                ),
              }
            : x,
        ),
      };

      data = {
        ...data,
        decisiones: [
          {
            id: uid("dec"),
            versionId,
            entregableId,
            tipo: "cambios",
            comentario,
            autor,
            fecha: ahora(),
          },
          ...data.decisiones,
        ],
      };

      data = conEvento(touchEntregable(touchProyecto(data, e.proyectoId), entregableId), {
        id: uid("ev"),
        tipo: "cambios",
        titulo: "Cambios solicitados",
        detalle: `${e.nombre} · v${v.numero}`,
        fecha: ahora(),
        proyectoId: e.proyectoId,
        entregableId,
        versionNumero: v.numero,
      });

      return { ...state, data };
    }

    case "SELECCIONAR_CLIENTE_PORTAL":
      return {
        ...state,
        config: { ...state.config, clientePortalId: action.payload.clienteId },
      };

    case "GUARDAR_CONFIGURACION":
      return {
        ...state,
        config: { ...state.config, ...action.payload },
      };

    case "RESTABLECER_DEMO":
      return {
        data: datosIniciales(),
        config: configuracionInicial(),
      };

    default:
      return state;
  }
}

interface ContextoNexo {
  data: DatosNexo;
  config: Configuracion;
  crearProyecto: (p: Proyecto) => void;
  editarProyecto: (p: Proyecto) => void;
  crearCliente: (c: Cliente) => void;
  editarCliente: (c: Cliente) => void;
  guardarEntregable: (e: Entregable, publicar: boolean) => void;
  aprobarVersion: (entregableId: string, versionId: string, autor: string) => void;
  solicitarCambios: (
    entregableId: string,
    versionId: string,
    autor: string,
    comentario: string,
  ) => void;
  seleccionarClientePortal: (clienteId: string | null) => void;
  guardarConfiguracion: (p: Partial<Configuracion>) => void;
  restablecerDemo: () => void;
}

const Ctx = createContext<ContextoNexo | null>(null);

export function ProveedorNexo({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, estadoInicial);
  const hydrated = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as EstadoNexo;
        if (parsed?.data && parsed?.config) {
          dispatch({ type: "HYDRATE", payload: parsed });
        }
      }
    } catch {
      // ignorar datos corruptos
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // sin almacenamiento disponible
    }
  }, [state]);

  const value = useMemo<ContextoNexo>(
    () => ({
      data: state.data,
      config: state.config,
      crearProyecto: (p) => dispatch({ type: "CREAR_PROYECTO", payload: p }),
      editarProyecto: (p) => dispatch({ type: "EDITAR_PROYECTO", payload: p }),
      crearCliente: (c) => dispatch({ type: "CREAR_CLIENTE", payload: c }),
      editarCliente: (c) => dispatch({ type: "EDITAR_CLIENTE", payload: c }),
      guardarEntregable: (e, publicar) =>
        dispatch({ type: "GUARDAR_ENTREGABLE", payload: { entregable: e, publicar } }),
      aprobarVersion: (entregableId, versionId, autor) =>
        dispatch({ type: "APROBAR_VERSION", payload: { entregableId, versionId, autor } }),
      solicitarCambios: (entregableId, versionId, autor, comentario) =>
        dispatch({
          type: "SOLICITAR_CAMBIOS",
          payload: { entregableId, versionId, autor, comentario },
        }),
      seleccionarClientePortal: (clienteId) =>
        dispatch({ type: "SELECCIONAR_CLIENTE_PORTAL", payload: { clienteId } }),
      guardarConfiguracion: (p) =>
        dispatch({ type: "GUARDAR_CONFIGURACION", payload: p }),
      restablecerDemo: () => dispatch({ type: "RESTABLECER_DEMO" }),
    }),
    [state],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useNexo(): ContextoNexo {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNexo debe usarse dentro de <ProveedorNexo>");
  return ctx;
}
