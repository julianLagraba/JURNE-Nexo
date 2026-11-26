"use client";

import { useEffect, useState, type FormEvent } from "react";
import { FileUp, Link2, Upload } from "lucide-react";
import { useNexo } from "@/lib/store";
import type { Entregable, TipoContenido, Version } from "@/lib/types";
import { generarToken, uid, cn } from "@/lib/utils";
import { estadoEntregable, ultimaVersion } from "@/lib/selectors";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Campo, Input, Select, Textarea } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

const MUESTRAS = [
  { nombre: "propuesta-identidad", extension: "pdf" },
  { nombre: "landing-principal", extension: "fig" },
  { nombre: "brand-guide", extension: "pdf" },
];

interface Props {
  open: boolean;
  onClose: () => void;
  entregable?: Entregable;
  proyectoIdPrecargado?: string;
  onPublicado: (entregable: Entregable) => void;
  onBorradorGuardado: (entregable: Entregable) => void;
}

export function EntregableForm({
  open,
  onClose,
  entregable,
  proyectoIdPrecargado,
  onPublicado,
  onBorradorGuardado,
}: Props) {
  const { data, guardarEntregable } = useNexo();
  const toast = useToast();

  const esNuevaVersion = !!entregable;
  const esBorrador = entregable
    ? estadoEntregable(entregable) === "borrador"
    : false;

  const [proyectoId, setProyectoId] = useState("");
  const [nombre, setNombre] = useState("");
  const [indicaciones, setIndicaciones] = useState("");
  const [tipo, setTipo] = useState<TipoContenido>("archivo");
  const [nombreArchivo, setNombreArchivo] = useState("");
  const [extension, setExtension] = useState("");
  const [url, setUrl] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [errores, setErrores] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    if (entregable) {
      setProyectoId(entregable.proyectoId);
      setNombre(entregable.nombre);
      setIndicaciones(entregable.indicaciones);
      const ultima = ultimaVersion(entregable);
      if (ultima?.contenido) {
        setTipo(ultima.contenido.tipo);
        setNombreArchivo(ultima.contenido.nombreArchivo ?? "");
        setExtension(ultima.contenido.extension ?? "");
        setUrl(ultima.contenido.url ?? "");
        setDescripcion(ultima.contenido.descripcion ?? "");
      }
    } else {
      setProyectoId(proyectoIdPrecargado ?? "");
      setNombre("");
      setIndicaciones("");
      setTipo("archivo");
      setNombreArchivo("");
      setExtension("");
      setUrl("");
      setDescripcion("");
    }
    setErrores({});
  }, [open, entregable, proyectoIdPrecargado]);

  function elegirArchivo(file: File) {
    const partes = file.name.split(".");
    const ext = partes.length > 1 ? partes.pop()! : "";
    setNombreArchivo(partes.join("."));
    setExtension(ext.toLowerCase());
  }

  function validar(): boolean {
    const e: Record<string, string> = {};
    if (!nombre.trim()) e.nombre = "Ingresá un nombre para el entregable.";
    if (!proyectoId) e.proyectoId = "Elegí un proyecto.";
    if (tipo === "archivo" && !nombreArchivo.trim()) {
      e.contenido = "Elegí un archivo de muestra.";
    }
    if (tipo === "enlace" && !url.trim()) {
      e.contenido = "Ingresá un enlace externo.";
    }
    setErrores(e);
    return Object.keys(e).length === 0;
  }

  function construirEntregable(publicar: boolean): Entregable {
    const contenido = {
      tipo,
      nombreArchivo: tipo === "archivo" ? nombreArchivo.trim() : undefined,
      extension: tipo === "archivo" ? extension : undefined,
      url: tipo === "enlace" ? url.trim() : undefined,
      descripcion: descripcion.trim() || undefined,
    };

    const ahora = new Date().toISOString();

    if (entregable) {
      const numero =
        esBorrador
          ? (ultimaVersion(entregable)?.numero ?? 1)
          : (ultimaVersion(entregable)?.numero ?? 0) + 1;
      const versionId = esBorrador
        ? ultimaVersion(entregable)!.id
        : uid("ver");

      const versiones: Version[] = esBorrador
        ? entregable.versiones.map((v) =>
            v.id === versionId
              ? {
                  ...v,
                  contenido,
                  indicaciones: indicaciones.trim() || undefined,
                  estado: publicar ? "pendiente" : "borrador",
                  publicadaAt: publicar ? ahora : v.publicadaAt,
                }
              : v,
          )
        : [
            ...entregable.versiones,
            {
              id: versionId,
              numero,
              contenido,
              indicaciones: indicaciones.trim() || undefined,
              estado: "pendiente",
              createdAt: ahora,
              publicadaAt: publicar ? ahora : undefined,
            },
          ];

      return {
        ...entregable,
        nombre: nombre.trim(),
        indicaciones: indicaciones.trim(),
        versiones,
        updatedAt: ahora,
      };
    }

    return {
      id: uid("entrega"),
      proyectoId,
      nombre: nombre.trim(),
      indicaciones: indicaciones.trim(),
      token: generarToken(),
      createdAt: ahora,
      updatedAt: ahora,
      versiones: [
        {
          id: uid("ver"),
          numero: 1,
          contenido,
          indicaciones: indicaciones.trim() || undefined,
          estado: publicar ? "pendiente" : "borrador",
          createdAt: ahora,
          publicadaAt: publicar ? ahora : undefined,
        },
      ],
    };
  }

  function submit(publicar: boolean) {
    if (!validar()) return;
    const e = construirEntregable(publicar);
    guardarEntregable(e, publicar);
    onClose();
    if (publicar) {
      onPublicado(e);
    } else {
      toast("Borrador guardado. Podés publicarlo cuando quieras.", { tipo: "info" });
      onBorradorGuardado(e);
    }
  }

  const titulo = esNuevaVersion
    ? esBorrador
      ? "Publicar versión"
      : "Nueva versión"
    : "Nuevo entregable";
  const textoDescripcion = esNuevaVersion
    ? esBorrador
      ? "Editá el borrador y publicalo para que el cliente pueda revisarlo."
      : `Sumá la v${(ultimaVersion(entregable!)?.numero ?? 0) + 1} al entregable.`
    : "Creá un entregable para compartir con tu cliente.";

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={titulo}
      description={textoDescripcion}
      width="max-w-xl"
      footer={
        <>
          {!esNuevaVersion && (
            <Button variant="secondary" onClick={() => submit(false)}>
              Guardar borrador
            </Button>
          )}
          <Button onClick={() => submit(true)}>
            {esNuevaVersion && !esBorrador
              ? `Publicar v${(ultimaVersion(entregable!)?.numero ?? 0) + 1}`
              : "Publicar versión"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        {!esNuevaVersion && (
          <Campo
            label="Proyecto"
            htmlFor="proyecto"
            required
            error={errores.proyectoId}
          >
            <Select
              id="proyecto"
              value={proyectoId}
              onChange={(e) => setProyectoId(e.target.value)}
              error={!!errores.proyectoId}
            >
              <option value="">Elegí un proyecto…</option>
              {data.proyectos.map((p) => {
                const cliente = data.clientes.find((c) => c.id === p.clienteId);
                return (
                  <option key={p.id} value={p.id}>
                    {p.nombre}
                    {cliente ? ` · ${cliente.empresa}` : ""}
                  </option>
                );
              })}
            </Select>
          </Campo>
        )}

        <Campo
          label="Nombre del entregable"
          htmlFor="nombre-entregable"
          required
          error={errores.nombre}
        >
          <Input
            id="nombre-entregable"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej. Propuesta de identidad visual"
            error={!!errores.nombre}
          />
        </Campo>

        <Campo
          label="Indicaciones para el cliente"
          htmlFor="indicaciones"
          hint="Qué tiene que mirar tu cliente y sobre qué esperás una decisión."
        >
          <Textarea
            id="indicaciones"
            value={indicaciones}
            onChange={(e) => setIndicaciones(e.target.value)}
            placeholder="Revisá la dirección visual y confirmá la paleta…"
          />
        </Campo>

        <div>
          <span className="text-sm font-medium text-grafito">Contenido</span>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setTipo("archivo")}
              className={cn(
                "flex items-center gap-2 rounded-control border px-3 py-2.5 text-sm font-medium transition-colors",
                tipo === "archivo"
                  ? "border-grafito/40 bg-lavanda-pastel text-grafito"
                  : "border-gris-perla text-grafito-suave hover:bg-lavanda-palida/50",
              )}
            >
              <FileUp size={16} strokeWidth={2} /> Archivo de muestra
            </button>
            <button
              type="button"
              onClick={() => setTipo("enlace")}
              className={cn(
                "flex items-center gap-2 rounded-control border px-3 py-2.5 text-sm font-medium transition-colors",
                tipo === "enlace"
                  ? "border-grafito/40 bg-lavanda-pastel text-grafito"
                  : "border-gris-perla text-grafito-suave hover:bg-lavanda-palida/50",
              )}
            >
              <Link2 size={16} strokeWidth={2} /> Enlace externo
            </button>
          </div>
        </div>

        {tipo === "archivo" ? (
          <div>
            <label
              htmlFor="archivo"
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-control border border-dashed border-gris-perla bg-lavanda-palida/40 px-4 py-6 text-center transition-colors hover:bg-lavanda-palida/70"
            >
              <Upload size={20} strokeWidth={2} className="text-grafito-suave" />
              <span className="text-sm font-medium text-grafito">
                {nombreArchivo
                  ? `${nombreArchivo}.${extension}`
                  : "Elegir un archivo de muestra local"}
              </span>
              <span className="text-xs text-grafito-tenue">
                Solo guardamos el nombre; no se sube ningún archivo.
              </span>
              <input
                id="archivo"
                type="file"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) elegirArchivo(f);
                }}
              />
            </label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {MUESTRAS.map((m) => (
                <button
                  key={m.nombre}
                  type="button"
                  onClick={() => {
                    setNombreArchivo(m.nombre);
                    setExtension(m.extension);
                  }}
                  className="rounded-full border border-gris-perla px-2.5 py-1 text-xs font-medium text-grafito-suave transition-colors hover:bg-lavanda-palida"
                >
                  {m.nombre}.{m.extension}
                </button>
              ))}
            </div>
            {errores.contenido && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#A63D42]">
                {errores.contenido}
              </p>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <Campo
              label="Enlace externo"
              htmlFor="url"
              required
              error={errores.contenido}
            >
              <Input
                id="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://…"
                error={!!errores.contenido}
                inputMode="url"
              />
            </Campo>
            <Campo label="Descripción del enlace" htmlFor="descripcion">
              <Input
                id="descripcion"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Ej. Prototipo navegable en Figma"
              />
            </Campo>
          </div>
        )}
      </div>
    </Dialog>
  );
}
