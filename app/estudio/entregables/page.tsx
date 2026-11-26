"use client";

import { useEffect, useState } from "react";
import { Plus, Search, Package } from "lucide-react";
import { useNexo } from "@/lib/store";
import type { Entregable } from "@/lib/types";
import { estadoEntregable } from "@/lib/selectors";
import { PageHeader } from "@/components/studio/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Select } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilaEntregable } from "@/components/studio/listas";
import { EntregableForm } from "@/components/studio/EntregableForm";
import { CompartirDialog } from "@/components/studio/CompartirDialog";

export default function EntregablesPage() {
  const { data } = useNexo();
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("todos");
  const [clienteId, setClienteId] = useState("todos");
  const [proyectoId, setProyectoId] = useState("todos");
  const [formAbierto, setFormAbierto] = useState(false);
  const [publicado, setPublicado] = useState<Entregable | null>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("estado");
    if (p) setEstado(p);
  }, []);

  const filtrados = data.entregables
    .filter((e) => {
      if (estado === "todos") return true;
      return estadoEntregable(e) === estado;
    })
    .filter((e) => {
      if (clienteId === "todos") return true;
      const proyecto = data.proyectos.find((p) => p.id === e.proyectoId);
      return proyecto?.clienteId === clienteId;
    })
    .filter((e) => (proyectoId === "todos" ? true : e.proyectoId === proyectoId))
    .filter((e) => {
      if (!busqueda.trim()) return true;
      const proyecto = data.proyectos.find((p) => p.id === e.proyectoId);
      const q = busqueda.toLowerCase();
      return (
        e.nombre.toLowerCase().includes(q) ||
        (proyecto?.nombre.toLowerCase().includes(q) ?? false)
      );
    })
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));

  return (
    <>
      <PageHeader
        titulo="Entregables"
        descripcion="Todo lo que compartiste con tus clientes, en un solo lugar."
        acciones={
          <Button onClick={() => setFormAbierto(true)}>
            <Plus size={16} strokeWidth={2} />
            Nuevo entregable
          </Button>
        }
      />

      <Card>
        <div className="flex flex-col gap-3 border-b border-gris-perla p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              size={16}
              strokeWidth={2}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-grafito-tenue"
            />
            <Input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar entregable o proyecto…"
              className="pl-9"
              aria-label="Buscar entregables"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Select
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              aria-label="Filtrar por estado"
            >
              <option value="todos">Todos los estados</option>
              <option value="pendiente">Pendiente de revisión</option>
              <option value="cambios">Cambios solicitados</option>
              <option value="aprobado">Aprobado</option>
              <option value="borrador">Borrador</option>
            </Select>
            <Select
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
              aria-label="Filtrar por cliente"
            >
              <option value="todos">Todos los clientes</option>
              {data.clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.empresa}
                </option>
              ))}
            </Select>
            <Select
              value={proyectoId}
              onChange={(e) => setProyectoId(e.target.value)}
              aria-label="Filtrar por proyecto"
            >
              <option value="todos">Todos los proyectos</option>
              {data.proyectos.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nombre}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {filtrados.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={<Package size={22} strokeWidth={2} />}
              title={
                busqueda || estado !== "todos" || clienteId !== "todos" || proyectoId !== "todos"
                  ? "No hay resultados"
                  : "Todavía no hay entregables"
              }
              description={
                busqueda || estado !== "todos" || clienteId !== "todos" || proyectoId !== "todos"
                  ? "Probá con otra búsqueda o cambiá los filtros."
                  : "Creá y publicá tu primer entregable para compartirlo."
              }
              action={
                !busqueda && estado === "todos" && clienteId === "todos" && proyectoId === "todos" ? (
                  <Button onClick={() => setFormAbierto(true)}>
                    <Plus size={16} strokeWidth={2} />
                    Nuevo entregable
                  </Button>
                ) : undefined
              }
            />
          </div>
        ) : (
          <div>
            {filtrados.map((e) => (
              <FilaEntregable key={e.id} entregable={e} />
            ))}
          </div>
        )}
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
