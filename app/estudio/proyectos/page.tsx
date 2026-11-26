"use client";

import { useEffect, useState } from "react";
import { Plus, Search, FolderKanban } from "lucide-react";
import { useNexo } from "@/lib/store";
import type { Proyecto } from "@/lib/types";
import { PageHeader } from "@/components/studio/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Select } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilaProyecto } from "@/components/studio/listas";
import { ProyectoForm } from "@/components/studio/ProyectoForm";

export default function ProyectosPage() {
  const { data } = useNexo();
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("todos");
  const [clienteId, setClienteId] = useState("todos");
  const [formAbierto, setFormAbierto] = useState(false);
  const [editando, setEditando] = useState<Proyecto | null>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("estado");
    if (p) setEstado(p);
  }, []);

  const filtrados = data.proyectos
    .filter((p) => (estado === "todos" ? true : p.estado === estado))
    .filter((p) => (clienteId === "todos" ? true : p.clienteId === clienteId))
    .filter((p) => {
      if (!busqueda.trim()) return true;
      const cliente = data.clientes.find((c) => c.id === p.clienteId);
      const q = busqueda.toLowerCase();
      return (
        p.nombre.toLowerCase().includes(q) ||
        (cliente?.empresa.toLowerCase().includes(q) ?? false) ||
        (cliente?.nombre.toLowerCase().includes(q) ?? false)
      );
    })
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));

  return (
    <>
      <PageHeader
        titulo="Proyectos"
        descripcion="Organizá el trabajo por proyecto y seguí el estado de cada uno."
        acciones={
          <Button onClick={() => setFormAbierto(true)}>
            <Plus size={16} strokeWidth={2} />
            Nuevo proyecto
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
              placeholder="Buscar por nombre o cliente…"
              className="pl-9"
              aria-label="Buscar proyectos"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:flex">
            <Select
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              aria-label="Filtrar por estado"
              className="sm:w-44"
            >
              <option value="todos">Todos los estados</option>
              <option value="activo">Activo</option>
              <option value="pausado">Pausado</option>
              <option value="finalizado">Finalizado</option>
            </Select>
            <Select
              value={clienteId}
              onChange={(e) => setClienteId(e.target.value)}
              aria-label="Filtrar por cliente"
              className="sm:w-48"
            >
              <option value="todos">Todos los clientes</option>
              {data.clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.empresa}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {filtrados.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={<FolderKanban size={22} strokeWidth={2} />}
              title={busqueda || estado !== "todos" || clienteId !== "todos"
                ? "No hay resultados"
                : "Todavía no hay proyectos"}
              description={
                busqueda || estado !== "todos" || clienteId !== "todos"
                  ? "Probá con otra búsqueda o cambiá los filtros."
                  : "Creá tu primer proyecto para empezar a compartir entregables."
              }
              action={
                !busqueda && estado === "todos" && clienteId === "todos" ? (
                  <Button onClick={() => setFormAbierto(true)}>
                    <Plus size={16} strokeWidth={2} />
                    Nuevo proyecto
                  </Button>
                ) : undefined
              }
            />
          </div>
        ) : (
          <div>
            {filtrados.map((p) => (
              <FilaProyecto key={p.id} proyecto={p} onEditar={() => setEditando(p)} />
            ))}
          </div>
        )}
      </Card>

      <ProyectoForm
        open={formAbierto || !!editando}
        onClose={() => {
          setFormAbierto(false);
          setEditando(null);
        }}
        proyecto={editando ?? undefined}
      />
    </>
  );
}
