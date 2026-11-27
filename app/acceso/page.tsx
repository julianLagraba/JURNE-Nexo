"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Eye, MessageSquareText } from "lucide-react";
import { useNexo } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { Campo, Input } from "@/components/ui/Input";
import { Logo } from "@/components/Logo";
import { useToast } from "@/components/ui/Toast";

function ComposiciónNacarada() {
  return (
    <div className="acceso-composition relative hidden h-full overflow-hidden lg:block">
      {/* Reflejos nacarados */}
      <div
        aria-hidden="true"
        className="acceso-orb acceso-orb-blue absolute -left-24 top-10 h-80 w-80 rounded-full"
      />
      <div
        aria-hidden="true"
        className="acceso-orb acceso-orb-lilac absolute right-0 top-1/3 h-96 w-96 rounded-full"
      />
      <div
        aria-hidden="true"
        className="acceso-orb acceso-orb-pearl absolute bottom-0 left-1/3 h-72 w-72 rounded-full"
      />
      {/* Formas curvas */}
      <div
        aria-hidden="true"
        className="acceso-ribbon acceso-ribbon-one absolute -right-20 -top-20 h-[34rem] w-[25rem] rounded-[48%] rotate-12"
      />
      <div
        aria-hidden="true"
        className="acceso-ribbon acceso-ribbon-two absolute -bottom-24 -left-10 h-[32rem] w-[24rem] rounded-[48%] -rotate-6"
      />
      <div aria-hidden="true" className="acceso-ribbon acceso-ribbon-three absolute right-[8%] top-[18%] h-[25rem] w-[18rem] rounded-[48%] -rotate-[28deg]" />

      <div className="relative flex h-full flex-col justify-center px-16 xl:px-20">
        <div className="max-w-md">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-grafito-suave">
            Compartir → revisar → decidir
          </p>
          <h2 className="titulo-editorial mt-3 text-[34px] leading-[1.1]">
            Cada versión, con su decisión registrada.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-grafito-suave">
            NEXO es el espacio donde Jurne comparte entregables, recibe
            devoluciones y guarda cada aprobación por versión. Sin hilos de mail
            perdidos.
          </p>
        </div>

        {/* Tarjeta de ejemplo */}
        <div className="mt-10 max-w-md rounded-panel border border-white/80 bg-white/80 p-5 shadow-card backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-grafito-tenue">
                Propuesta de identidad · v2
              </p>
              <p className="mt-2 text-sm font-semibold text-grafito">
                Rediseño web editorial
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-azul-hielo px-2.5 py-1 text-xs font-semibold text-grafito">
              Pendiente
            </span>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-grafito-suave">
            <MessageSquareText size={15} className="text-grafito-tenue" />
            <span>Valentina pidió cambios en la v1 y ya aprobó la home.</span>
          </div>
          <div className="mt-3 flex items-center gap-2 text-sm font-medium text-grafito">
            <CheckCircle2 size={15} className="text-grafito-suave" />
            <span>2 decisiones registradas esta semana</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AccesoPage() {
  const router = useRouter();
  const { config, guardarConfiguracion } = useNexo();
  const toast = useToast();
  const [nombre, setNombre] = useState(config.nombrePerfil);
  const [espacio, setEspacio] = useState(config.nombreEspacio);
  const [error, setError] = useState("");

  function entrarComoEstudio(e: FormEvent) {
    e.preventDefault();
    if (!nombre.trim()) {
      setError("Ingresá tu nombre para continuar.");
      return;
    }
    guardarConfiguracion({
      nombrePerfil: nombre.trim(),
      nombreEspacio: espacio.trim() || "Jurne Studio",
    });
    toast(`Hola ${nombre.trim()}, entraste como estudio.`, { tipo: "info" });
    router.push("/estudio/inicio");
  }

  return (
    <div className="acceso-page relative isolate grid min-h-screen overflow-hidden lg:grid-cols-[5fr_7fr]">
      {/* Detalle de fondo en móvil */}
      <div
        aria-hidden="true"
        className="acceso-mobile-glow pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden lg:hidden"
      >
        <div className="acceso-orb acceso-orb-blue absolute -left-16 -top-10 h-52 w-52 rounded-full" />
        <div className="acceso-orb acceso-orb-lilac absolute -right-10 top-4 h-56 w-56 rounded-full" />
        <div className="acceso-ribbon acceso-ribbon-mobile absolute -right-12 -top-32 h-80 w-56 rounded-[48%] rotate-[25deg]" />
      </div>

      <div className="relative flex items-center justify-center px-6 py-14 sm:px-10">
        <div className="acceso-form-surface w-full max-w-sm">
          <Logo size="lg" />
          <h1 className="titulo-editorial mt-8 text-[32px] leading-[1.1] sm:text-[36px]">
            Compartí, revisá y aprobá
            <br />
            entregables.
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-grafito-suave">
            Entrá a la demo con un perfil de prueba. No hace falta crear cuenta:
            todo queda guardado en este navegador.
          </p>

          <form onSubmit={entrarComoEstudio} className="mt-8 flex flex-col gap-4">
            <Campo label="Tu nombre" htmlFor="nombre" required error={error}>
              <Input
                id="nombre"
                value={nombre}
                onChange={(e) => {
                  setNombre(e.target.value);
                  if (error) setError("");
                }}
                error={!!error}
                placeholder="Ej. Julián Aguirre"
                autoComplete="name"
              />
            </Campo>
            <Campo label="Nombre del espacio" htmlFor="espacio">
              <Input
                id="espacio"
                value={espacio}
                onChange={(e) => setEspacio(e.target.value)}
                placeholder="Jurne Studio"
              />
            </Campo>

            <Button type="submit" size="lg" className="mt-1 w-full">
              Entrar como estudio
              <ArrowRight size={18} strokeWidth={2} />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              className="w-full"
              onClick={() => router.push("/portal")}
            >
              <Eye size={18} strokeWidth={2} />
              Ver portal del cliente
            </Button>
          </form>

          <p className="mt-6 text-xs leading-relaxed text-grafito-tenue">
            Demo de frontend de NEXO · Jurne Studio. Las entregas creadas
            localmente se pueden abrir en este mismo navegador.
          </p>
        </div>
      </div>

      <ComposiciónNacarada />
    </div>
  );
}
