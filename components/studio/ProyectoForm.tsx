"use client";

import { useEffect, useState } from "react";
import { useNexo } from "@/lib/store";
import type { EstadoProyecto, Proyecto } from "@/lib/types";
import { uid } from "@/lib/utils";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Campo, Input, Select, Textarea } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export function ProyectoForm({
  open,
  onClose,
  proyecto,
}: {
  open: boolean;
  onClose: () => void;
  proyecto?: Proyecto;
}) {
  const { data, crearProyecto, editarProyecto } = useNexo();
  const toast = useToast();

  const [nombre, setNombre] = useState("");
  const [clienteId, setClienteId] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [estado, setEstado] = useState<EstadoProyecto>("activo");
  const [errores, setErrores] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setNombre(proyecto?.nombre ?? "");
    setClienteId(proyecto?.clienteId ?? "");
    setDescripcion(proyecto?.descripcion ?? "");
    setEstado(proyecto?.estado ?? "activo");
    setErrores({});
  }, [open, proyecto]);

  function guardar() {
    const e: Record<string, string> = {};
    if (!nombre.trim()) e.nombre = "Ingresá un nombre para el proyecto.";
    if (!clienteId) e.clienteId = "Elegí un cliente.";
    setErrores(e);
    if (Object.keys(e).length) return;

    const ahora = new Date().toISOString();
    if (proyecto) {
      editarProyecto({
        ...proyecto,
        nombre: nombre.trim(),
        clienteId,
        descripcion: descripcion.trim(),
        estado,
        updatedAt: ahora,
      });
      toast("Proyecto actualizado.");
    } else {
      crearProyecto({
        id: uid("proy"),
        nombre: nombre.trim(),
        clienteId,
        descripcion: descripcion.trim(),
        estado,
        createdAt: ahora,
        updatedAt: ahora,
      });
      toast("Proyecto creado.");
    }
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={proyecto ? "Editar proyecto" : "Nuevo proyecto"}
      description="Organizá el trabajo por proyecto y asociá un cliente."
      width="max-w-lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={guardar}>{proyecto ? "Guardar cambios" : "Crear proyecto"}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Campo label="Nombre" htmlFor="proy-nombre" required error={errores.nombre}>
          <Input
            id="proy-nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej. Rediseño web editorial"
            error={!!errores.nombre}
          />
        </Campo>
        <Campo label="Cliente" htmlFor="proy-cliente" required error={errores.clienteId}>
          <Select
            id="proy-cliente"
            value={clienteId}
            onChange={(e) => setClienteId(e.target.value)}
            error={!!errores.clienteId}
          >
            <option value="">Elegí un cliente…</option>
            {data.clientes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.empresa} · {c.nombre}
              </option>
            ))}
          </Select>
        </Campo>
        <Campo label="Descripción" htmlFor="proy-desc">
          <Textarea
            id="proy-desc"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Qué abarca el proyecto…"
          />
        </Campo>
        <Campo label="Estado" htmlFor="proy-estado">
          <Select
            id="proy-estado"
            value={estado}
            onChange={(e) => setEstado(e.target.value as EstadoProyecto)}
          >
            <option value="activo">Activo</option>
            <option value="pausado">Pausado</option>
            <option value="finalizado">Finalizado</option>
          </Select>
        </Campo>
      </div>
    </Dialog>
  );
}
