"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Save, RotateCcw, AlertTriangle } from "lucide-react";
import { useNexo } from "@/lib/store";
import { PageHeader } from "@/components/studio/PageHeader";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Campo, Input, Select } from "@/components/ui/Input";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/Toast";

export default function ConfiguracionPage() {
  const router = useRouter();
  const { config, data, guardarConfiguracion, restablecerDemo } = useNexo();
  const toast = useToast();

  const [nombreEspacio, setNombreEspacio] = useState(config.nombreEspacio);
  const [nombrePerfil, setNombrePerfil] = useState(config.nombrePerfil);
  const [emailPerfil, setEmailPerfil] = useState(config.emailPerfil);
  const [clientePortalId, setClientePortalId] = useState(
    config.clientePortalId ?? "",
  );
  const [resetAbierto, setResetAbierto] = useState(false);

  useEffect(() => {
    setNombreEspacio(config.nombreEspacio);
    setNombrePerfil(config.nombrePerfil);
    setEmailPerfil(config.emailPerfil);
    setClientePortalId(config.clientePortalId ?? "");
  }, [config]);

  function guardar() {
    guardarConfiguracion({
      nombreEspacio: nombreEspacio.trim() || "Jurne Studio",
      nombrePerfil: nombrePerfil.trim() || "Julián Aguirre",
      emailPerfil: emailPerfil.trim(),
      clientePortalId: clientePortalId || null,
    });
    toast("Configuración guardada.");
  }

  function confirmarReset() {
    restablecerDemo();
    setResetAbierto(false);
    toast("Demo restablecida a su estado inicial.", { tipo: "info" });
    router.push("/acceso");
  }

  return (
    <>
      <PageHeader
        titulo="Configuración"
        descripcion="Ajustes de la demo con efecto visible en la interfaz."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="text-[17px] font-semibold text-grafito">Perfil de la demo</h2>
          </CardHeader>
          <CardBody className="flex flex-col gap-4">
            <Campo label="Nombre del espacio" htmlFor="espacio">
              <Input
                id="espacio"
                value={nombreEspacio}
                onChange={(e) => setNombreEspacio(e.target.value)}
              />
            </Campo>
            <Campo label="Tu nombre" htmlFor="perfil-nombre">
              <Input
                id="perfil-nombre"
                value={nombrePerfil}
                onChange={(e) => setNombrePerfil(e.target.value)}
              />
            </Campo>
            <Campo label="Email" htmlFor="perfil-email">
              <Input
                id="perfil-email"
                type="email"
                value={emailPerfil}
                onChange={(e) => setEmailPerfil(e.target.value)}
              />
            </Campo>
            <Campo
              label="Portal del cliente (demo)"
              htmlFor="portal-cliente"
              hint="Define qué cliente se ve al abrir el portal."
            >
              <Select
                id="portal-cliente"
                value={clientePortalId}
                onChange={(e) => setClientePortalId(e.target.value)}
              >
                {data.clientes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.empresa} · {c.nombre}
                  </option>
                ))}
              </Select>
            </Campo>
            <div>
              <Button onClick={guardar}>
                <Save size={16} strokeWidth={2} />
                Guardar cambios
              </Button>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-[17px] font-semibold text-grafito">Zona de demo</h2>
          </CardHeader>
          <CardBody className="flex flex-col gap-4">
            <div className="rounded-control border border-[#EAD6D6] bg-[#F9ECEC] p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-[#A63D42]" />
                <div>
                  <p className="text-sm font-semibold text-[#8F353A]">
                    Restablecer demo
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-grafito-suave">
                    Vuelve todos los datos a su estado inicial y borra lo que hayas
                    creado en este navegador. Esta acción no se puede deshacer.
                  </p>
                </div>
              </div>
              <Button variant="danger" className="mt-3" onClick={() => setResetAbierto(true)}>
                <RotateCcw size={16} strokeWidth={2} />
                Restablecer demo
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>

      <Dialog
        open={resetAbierto}
        onClose={() => setResetAbierto(false)}
        title="¿Restablecer la demo?"
        description="Se borrarán los proyectos, entregables y decisiones que hayas creado y se recuperarán los datos de muestra."
        width="max-w-md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setResetAbierto(false)}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={confirmarReset}>
              <RotateCcw size={16} strokeWidth={2} />
              Restablecer
            </Button>
          </>
        }
      >
        <p className="text-sm text-grafito-suave">
          Esta acción afecta únicamente a esta demo local. No se envía ni se elimina
          información en ningún servidor.
        </p>
      </Dialog>
    </>
  );
}
