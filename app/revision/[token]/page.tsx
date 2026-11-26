"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  MessageSquareText,
  Clock,
  AlertTriangle,
  History,
  ArrowLeft,
  Check,
} from "lucide-react";
import { useNexo } from "@/lib/store";
import { versionActual, entregablePorToken } from "@/lib/selectors";
import { fechaCorta, fechaRelativa, ESTADO_VERSION_LABEL } from "@/lib/format";
import type { Entregable, Version } from "@/lib/types";
import { Logo } from "@/components/Logo";
import { EstadoVersionBadge } from "@/components/EstadoBadge";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Campo, Textarea } from "@/components/ui/Input";
import { VistaPrevia } from "@/components/VistaPrevia";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";

export default function RevisionPage({
  params,
}: {
  params: { token: string };
}) {
  const { data, config, aprobarVersion, solicitarCambios } = useNexo();
  const toast = useToast();

  const [versionParam, setVersionParam] = useState<number | null>(null);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("v");
    if (p) setVersionParam(Number(p));
  }, []);

  const entregable = entregablePorToken(data, params.token);

  const [dialogo, setDialogo] = useState<"aprobar" | "cambios" | null>(null);
  const [resultado, setResultado] = useState<{
    tipo: "aprobado" | "cambios";
    version: Version;
  } | null>(null);

  if (!entregable) return <EnlaceInvalido />;

  const proyecto = data.proyectos.find((p) => p.id === entregable.proyectoId);
  const cliente = data.clientes.find((c) => c.id === proyecto?.clienteId);
  const autor = cliente?.nombre ?? "Cliente";

  const actual = versionActual(entregable);
  if (!actual) return <EntregaIndisponible />;

  const versionesOrdenadas = [...entregable.versiones].sort(
    (a, b) => b.numero - a.numero,
  );

  const seleccionada =
    (versionParam !== null &&
      versionesOrdenadas.find((v) => v.numero === versionParam)) ||
    actual;

  const esAnterior = seleccionada.numero < actual.numero;
  const esPendiente = seleccionada.estado === "pendiente";

  function decidir(tipo: "aprobado" | "cambios", comentario?: string) {
    if (tipo === "aprobado") {
      aprobarVersion(entregable!.id, seleccionada!.id, autor);
      toast("Versión aprobada.");
    } else {
      solicitarCambios(entregable!.id, seleccionada!.id, autor, comentario!);
      toast("Cambios solicitados.");
    }
    setResultado({ tipo, version: seleccionada! });
    setDialogo(null);
  }

  // Resultado de la revisión
  if (resultado) {
    return (
      <Resultado
        resultado={resultado}
        entregable={entregable}
        proyectoId={proyecto?.id}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 py-6 sm:px-6">
        <header className="mb-6 flex items-center justify-between">
          <Link href="/portal" aria-label="Volver al portal">
            <Logo size="sm" />
          </Link>
          <span className="text-xs text-grafito-tenue">
            {config.nombreEspacio} · Revisión de entregable
          </span>
        </header>

        {esAnterior && (
          <div className="mb-5 flex items-start gap-3 rounded-panel border border-ambar-suave bg-ambar-suave/50 px-4 py-3">
            <History size={17} strokeWidth={2} className="mt-0.5 shrink-0 text-grafito-suave" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-grafito">
                Estás viendo una versión anterior
              </p>
              <p className="mt-0.5 text-sm text-grafito-suave">
                La versión vigente es la v{actual.numero}.
              </p>
              <Link
                href={`/revision/${entregable.token}`}
                className="mt-1 inline-block text-sm font-semibold text-grafito underline underline-offset-2"
              >
                Ir a la versión vigente
              </Link>
            </div>
          </div>
        )}

        <main className="flex flex-1 flex-col gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="titulo-editorial text-2xl leading-tight sm:text-[28px]">
                {entregable.nombre}
              </h1>
              <span className="rounded-full bg-lavanda-palida px-2.5 py-1 text-sm font-semibold text-grafito">
                v{seleccionada.numero}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <EstadoVersionBadge estado={seleccionada.estado} />
              <span className="text-xs text-grafito-tenue">
                {seleccionada.estado === "borrador"
                  ? `Creada ${fechaRelativa(seleccionada.createdAt)}`
                  : `Publicada ${fechaCorta(seleccionada.publicadaAt ?? seleccionada.createdAt)}`}
              </span>
            </div>
          </div>

          <Card className="overflow-hidden">
            <CardBody>
              <VistaPrevia version={seleccionada} />
            </CardBody>
          </Card>

          {seleccionada.indicaciones && (
            <Card>
              <CardHeader>
                <h2 className="text-[17px] font-semibold text-grafito">
                  Indicaciones del estudio
                </h2>
              </CardHeader>
              <CardBody>
                <p className="text-sm leading-relaxed text-grafito-suave">
                  {seleccionada.indicaciones}
                </p>
              </CardBody>
            </Card>
          )}

          {/* Acciones de revisión: en primer plano, sin tapar el contenido */}
          {esPendiente && !esAnterior && (
            <Card className="border-t border-gris-perla shadow-card">
              <CardBody className="flex flex-col gap-2.5 sm:flex-row">
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={() => setDialogo("aprobar")}
                >
                  <Check size={18} strokeWidth={2} />
                  Aprobar versión
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setDialogo("cambios")}
                >
                  <MessageSquareText size={18} strokeWidth={2} />
                  Solicitar cambios
                </Button>
              </CardBody>
            </Card>
          )}

          {versionesOrdenadas.length > 1 && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <History size={16} strokeWidth={2} className="text-grafito-suave" />
                  <h2 className="text-[17px] font-semibold text-grafito">Historial</h2>
                </div>
              </CardHeader>
              <div>
                {versionesOrdenadas.map((v) => {
                  const dec = data.decisiones.find((d) => d.versionId === v.id);
                  return (
                    <div
                      key={v.id}
                      className="flex items-center gap-3 border-b border-gris-perla px-5 py-3 last:border-0"
                    >
                      <span className="w-7 shrink-0 text-sm font-bold text-grafito">
                        v{v.numero}
                      </span>
                      <div className="min-w-0 flex-1">
                        <EstadoVersionBadge estado={v.estado} />
                        {dec?.tipo === "cambios" && dec.comentario && (
                          <p className="mt-1 truncate text-sm text-grafito-suave">
                            “{dec.comentario}”
                          </p>
                        )}
                      </div>
                      {v.id !== seleccionada.id && (
                        <Link
                          href={`/revision/${entregable.token}?v=${v.numero}`}
                          className="shrink-0 text-sm font-semibold text-grafito underline-offset-2 hover:underline"
                        >
                          Ver
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          {seleccionada.estado === "aprobado" && (
            <div className="rounded-panel border border-verde-suave bg-verde-suave/50 px-5 py-4">
              <div className="flex items-center gap-2 text-grafito">
                <CheckCircle2 size={17} strokeWidth={2} />
                <p className="text-sm font-semibold">
                  Aprobaste esta versión. ¡Gracias por la revisión!
                </p>
              </div>
            </div>
          )}
          {seleccionada.estado === "cambios" && (
            <div className="rounded-panel border border-lavanda-pastel bg-lavanda-pastel/40 px-5 py-4">
              <div className="flex items-center gap-2 text-grafito">
                <MessageSquareText size={17} strokeWidth={2} />
                <p className="text-sm font-semibold">
                  Pediste cambios en esta versión. El estudio ya está trabajando en la
                  próxima.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>

      <DialogAprobar
        open={dialogo === "aprobar"}
        onClose={() => setDialogo(null)}
        entregable={entregable}
        version={seleccionada}
        onConfirmar={() => decidir("aprobado")}
      />
      <DialogCambios
        open={dialogo === "cambios"}
        onClose={() => setDialogo(null)}
        entregable={entregable}
        version={seleccionada}
        onConfirmar={(comentario) => decidir("cambios", comentario)}
      />
    </div>
  );
}

function EnlaceInvalido() {
  return (
    <CenteredFeedback
      icon={<AlertTriangle size={22} strokeWidth={2} />}
      titulo="Enlace inválido"
      descripcion="Este enlace de revisión no existe o ya no está disponible. Pedile a tu estudio que te comparta un enlace nuevo."
    />
  );
}

function EntregaIndisponible() {
  return (
    <CenteredFeedback
      icon={<Clock size={22} strokeWidth={2} />}
      titulo="Entrega indisponible"
      descripcion="Este entregable todavía no tiene una versión publicada."
    />
  );
}

function CenteredFeedback({
  icon,
  titulo,
  descripcion,
}: {
  icon: ReactNode;
  titulo: string;
  descripcion: string;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="w-full max-w-sm text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-panel bg-lavanda-palida text-grafito-suave">
          {icon}
        </div>
        <h1 className="titulo-editorial mt-4 text-xl">{titulo}</h1>
        <p className="mt-2 text-sm leading-relaxed text-grafito-suave">{descripcion}</p>
        <Button href="/portal" variant="secondary" className="mt-5">
          <ArrowLeft size={16} strokeWidth={2} />
          Volver al portal
        </Button>
      </div>
    </div>
  );
}

function DialogAprobar({
  open,
  onClose,
  entregable,
  version,
  onConfirmar,
}: {
  open: boolean;
  onClose: () => void;
  entregable: Entregable;
  version: Version;
  onConfirmar: () => void;
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Aprobar versión"
      description="Confirmá que esta versión queda aprobada."
      width="max-w-md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={onConfirmar}>
            <Check size={16} strokeWidth={2} />
            Aprobar v{version.numero}
          </Button>
        </>
      }
    >
      <div className="rounded-control border border-gris-perla bg-lavanda-palida/50 p-4">
        <p className="text-sm font-semibold text-grafito">{entregable.nombre}</p>
        <p className="mt-1 text-sm text-grafito-suave">
          Vas a aprobar la v{version.numero}. Esta decisión quedará registrada y el
          estudio la verá en su panel.
        </p>
      </div>
    </Dialog>
  );
}

function DialogCambios({
  open,
  onClose,
  entregable,
  version,
  onConfirmar,
}: {
  open: boolean;
  onClose: () => void;
  entregable: Entregable;
  version: Version;
  onConfirmar: (comentario: string) => void;
}) {
  const [comentario, setComentario] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setComentario("");
      setError("");
    }
  }, [open]);

  function confirmar() {
    if (!comentario.trim()) {
      setError("Contanos qué querés cambiar para poder continuar.");
      return;
    }
    onConfirmar(comentario.trim());
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Solicitar cambios"
      description={`Indicá qué ajustes necesita la v${version.numero} de ${entregable.nombre}.`}
      width="max-w-md"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={confirmar}>
            <MessageSquareText size={16} strokeWidth={2} />
            Enviar devolución
          </Button>
        </>
      }
    >
      <Campo
        label="Devolución"
        htmlFor="devolucion"
        required
        error={error}
        hint="Tu comentario se guarda junto con la decisión."
      >
        <Textarea
          id="devolucion"
          value={comentario}
          onChange={(e) => {
            setComentario(e.target.value);
            if (error) setError("");
          }}
          error={!!error}
          placeholder="Ej. La paleta se siente fría, ¿podemos probar tonos más cálidos?"
        />
      </Campo>
    </Dialog>
  );
}

function Resultado({
  resultado,
  entregable,
  proyectoId,
}: {
  resultado: { tipo: "aprobado" | "cambios"; version: Version };
  entregable: Entregable;
  proyectoId?: string;
}) {
  const aprobado = resultado.tipo === "aprobado";
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="w-full max-w-md">
        <div className="text-center">
          <div
            className={cn(
              "mx-auto flex h-16 w-16 items-center justify-center rounded-full",
              aprobado ? "bg-verde-suave text-grafito" : "bg-lavanda-pastel text-grafito",
            )}
          >
            {aprobado ? (
              <CheckCircle2 size={30} strokeWidth={2} />
            ) : (
              <MessageSquareText size={30} strokeWidth={2} />
            )}
          </div>
          <h1 className="titulo-editorial mt-5 text-2xl leading-tight">
            {aprobado ? "¡Versión aprobada!" : "Cambios solicitados"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-grafito-suave">
            {aprobado
              ? `Aprobaste la v${resultado.version.numero} de “${entregable.nombre}”.`
              : `Registramos tu devolución sobre la v${resultado.version.numero} de “${entregable.nombre}”.`}
          </p>
        </div>

        <Card className="mt-6">
          <CardBody className="flex flex-col gap-2 text-sm">
            <FilaResultado etiqueta="Entregable" valor={entregable.nombre} />
            <FilaResultado etiqueta="Versión" valor={`v${resultado.version.numero}`} />
            <FilaResultado
              etiqueta="Estado"
              valor={ESTADO_VERSION_LABEL[resultado.tipo]}
            />
          </CardBody>
        </Card>

        <div className="mt-5 flex flex-col gap-2">
          {proyectoId && (
            <Button size="lg" href={`/portal/proyectos/${proyectoId}`}>
              Volver al proyecto
            </Button>
          )}
          <Button size="lg" variant="secondary" href="/portal">
            Volver a mis proyectos
          </Button>
        </div>
      </div>
    </div>
  );
}

function FilaResultado({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-grafito-suave">{etiqueta}</span>
      <span className="text-right font-medium text-grafito">{valor}</span>
    </div>
  );
}
