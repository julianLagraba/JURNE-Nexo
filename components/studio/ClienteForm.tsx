"use client";

import { useEffect, useState } from "react";
import { useNexo } from "@/lib/store";
import type { Cliente, EstadoInvitacion } from "@/lib/types";
import { uid } from "@/lib/utils";
import { Dialog } from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";
import { Campo, Input, Select } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export function ClienteForm({
  open,
  onClose,
  cliente,
}: {
  open: boolean;
  onClose: () => void;
  cliente?: Cliente;
}) {
  const { crearCliente, editarCliente } = useNexo();
  const toast = useToast();

  const [nombre, setNombre] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [rol, setRol] = useState("");
  const [invitacion, setInvitacion] = useState<EstadoInvitacion>("sin-invitar");
  const [errores, setErrores] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setNombre(cliente?.nombre ?? "");
    setEmpresa(cliente?.empresa ?? "");
    setEmail(cliente?.email ?? "");
    setTelefono(cliente?.telefono ?? "");
    setRol(cliente?.rol ?? "");
    setInvitacion(cliente?.estadoInvitacion ?? "sin-invitar");
    setErrores({});
  }, [open, cliente]);

  function guardar() {
    const e: Record<string, string> = {};
    if (!nombre.trim()) e.nombre = "Ingresá el nombre del contacto.";
    if (!empresa.trim()) e.empresa = "Ingresá la empresa.";
    if (!email.trim()) e.email = "Ingresá un email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = "El email no parece válido.";
    setErrores(e);
    if (Object.keys(e).length) return;

    const datos = {
      nombre: nombre.trim(),
      empresa: empresa.trim(),
      email: email.trim(),
      telefono: telefono.trim(),
      rol: rol.trim(),
      estadoInvitacion: invitacion,
    };

    if (cliente) {
      editarCliente({ ...cliente, ...datos });
      toast("Cliente actualizado.");
    } else {
      crearCliente({ id: uid("cliente"), ...datos });
      toast("Cliente creado.");
    }
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={cliente ? "Editar cliente" : "Nuevo cliente"}
      description="Guardá el contacto y el estado de su invitación al portal."
      width="max-w-lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={guardar}>{cliente ? "Guardar cambios" : "Crear cliente"}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo label="Contacto" htmlFor="cli-nombre" required error={errores.nombre}>
            <Input
              id="cli-nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Valentina Ríos"
              error={!!errores.nombre}
            />
          </Campo>
          <Campo label="Empresa" htmlFor="cli-empresa" required error={errores.empresa}>
            <Input
              id="cli-empresa"
              value={empresa}
              onChange={(e) => setEmpresa(e.target.value)}
              placeholder="Editorial Alba"
              error={!!errores.empresa}
            />
          </Campo>
        </div>
        <Campo label="Email" htmlFor="cli-email" required error={errores.email}>
          <Input
            id="cli-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nombre@empresa.com"
            error={!!errores.email}
          />
        </Campo>
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo label="Teléfono" htmlFor="cli-tel">
            <Input
              id="cli-tel"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              placeholder="+54 11 …"
            />
          </Campo>
          <Campo label="Rol" htmlFor="cli-rol">
            <Input
              id="cli-rol"
              value={rol}
              onChange={(e) => setRol(e.target.value)}
              placeholder="Directora editorial"
            />
          </Campo>
        </div>
        <Campo
          label="Invitación al portal"
          htmlFor="cli-invitacion"
          hint="Simulación: define si el cliente ya puede acceder al portal."
        >
          <Select
            id="cli-invitacion"
            value={invitacion}
            onChange={(e) => setInvitacion(e.target.value as EstadoInvitacion)}
          >
            <option value="invitado">Invitado</option>
            <option value="pendiente">Invitación pendiente</option>
            <option value="sin-invitar">Sin invitar</option>
          </Select>
        </Campo>
      </div>
    </Dialog>
  );
}
