"use client";

import { useState } from "react";
import { Plus, Search, Users } from "lucide-react";
import { useNexo } from "@/lib/store";
import type { Cliente } from "@/lib/types";
import { PageHeader } from "@/components/studio/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Select } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilaCliente } from "@/components/studio/listas";
import { ClienteForm } from "@/components/studio/ClienteForm";

export default function ClientesPage() {
  const { data } = useNexo();
  const [busqueda, setBusqueda] = useState("");
  const [invitacion, setInvitacion] = useState("todos");
  const [formAbierto, setFormAbierto] = useState(false);
  const [editando, setEditando] = useState<Cliente | null>(null);

  const filtrados = data.clientes
    .filter((c) => (invitacion === "todos" ? true : c.estadoInvitacion === invitacion))
    .filter((c) => {
      if (!busqueda.trim()) return true;
      const q = busqueda.toLowerCase();
      return (
        c.nombre.toLowerCase().includes(q) ||
        c.empresa.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => a.empresa.localeCompare(b.empresa));

  return (
    <>
      <PageHeader
        titulo="Clientes"
        descripcion="Los contactos con los que compartís entregables y decisiones."
        acciones={
          <Button onClick={() => setFormAbierto(true)}>
            <Plus size={16} strokeWidth={2} />
            Nuevo cliente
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
              placeholder="Buscar por nombre, empresa o email…"
              className="pl-9"
              aria-label="Buscar clientes"
            />
          </div>
          <Select
            value={invitacion}
            onChange={(e) => setInvitacion(e.target.value)}
            aria-label="Filtrar por invitación"
            className="sm:w-52"
          >
            <option value="todos">Todas las invitaciones</option>
            <option value="invitado">Invitado</option>
            <option value="pendiente">Invitación pendiente</option>
            <option value="sin-invitar">Sin invitar</option>
          </Select>
        </div>

        {filtrados.length === 0 ? (
          <div className="p-5">
            <EmptyState
              icon={<Users size={22} strokeWidth={2} />}
              title={busqueda || invitacion !== "todos" ? "No hay resultados" : "Sin clientes"}
              description={
                busqueda || invitacion !== "todos"
                  ? "Probá con otra búsqueda o cambiá el filtro."
                  : "Creá tu primer cliente para asociarlo a un proyecto."
              }
              action={
                !busqueda && invitacion === "todos" ? (
                  <Button onClick={() => setFormAbierto(true)}>
                    <Plus size={16} strokeWidth={2} />
                    Nuevo cliente
                  </Button>
                ) : undefined
              }
            />
          </div>
        ) : (
          <div>
            {filtrados.map((c) => (
              <FilaCliente key={c.id} cliente={c} onEditar={() => setEditando(c)} />
            ))}
          </div>
        )}
      </Card>

      <ClienteForm
        open={formAbierto || !!editando}
        onClose={() => {
          setFormAbierto(false);
          setEditando(null);
        }}
        cliente={editando ?? undefined}
      />
    </>
  );
}
