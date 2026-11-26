"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";

type TipoToast = "success" | "info" | "error";

interface ToastItem {
  id: string;
  tipo: TipoToast;
  mensaje: string;
  accion?: { label: string; href: string };
}

interface OpcionesToast {
  tipo?: TipoToast;
  accion?: { label: string; href: string };
}

const Ctx = createContext<((mensaje: string, opciones?: OpcionesToast) => void) | null>(
  null,
);

const iconos: Record<TipoToast, ReactNode> = {
  success: <CheckCircle2 size={18} strokeWidth={2} />,
  info: <Info size={18} strokeWidth={2} />,
  error: <AlertCircle size={18} strokeWidth={2} />,
};

export function ProveedorToast({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);

  const push = useCallback((mensaje: string, opciones?: OpcionesToast) => {
    const id = String(++idRef.current);
    setToasts((prev) => [
      ...prev,
      { id, mensaje, tipo: opciones?.tipo ?? "success", accion: opciones?.accion },
    ]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const cerrar = (id: string) =>
    setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <Ctx.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:left-auto sm:right-4 sm:translate-x-0"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex items-start gap-3 rounded-control border border-gris-perla bg-white px-4 py-3 shadow-pop animate-slide-up"
          >
            <span
              className={cn(
                "mt-0.5 shrink-0",
                t.tipo === "success" && "text-[#2F7D4F]",
                t.tipo === "info" && "text-grafito-suave",
                t.tipo === "error" && "text-[#A63D42]",
              )}
            >
              {iconos[t.tipo]}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium leading-snug text-grafito">{t.mensaje}</p>
              {t.accion && (
                <Link
                  href={t.accion.href}
                  className="mt-1 inline-block text-sm font-semibold text-grafito underline underline-offset-2"
                >
                  {t.accion.label}
                </Link>
              )}
            </div>
            <button
              type="button"
              onClick={() => cerrar(t.id)}
              aria-label="Cerrar notificación"
              className="shrink-0 rounded-md p-1 text-grafito-tenue transition-colors hover:text-grafito"
            >
              <X size={16} strokeWidth={2} />
            </button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useToast() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useToast debe usarse dentro de <ProveedorToast>");
  return ctx;
}
