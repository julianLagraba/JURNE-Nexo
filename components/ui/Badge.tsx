import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variante =
  | "gris"
  | "azul"
  | "lavanda"
  | "verde"
  | "ambar"
  | "grafito";

const estilos: Record<Variante, string> = {
  gris: "bg-gris-perla text-grafito",
  azul: "bg-azul-hielo text-grafito",
  lavanda: "bg-lavanda-pastel text-grafito",
  verde: "bg-verde-suave text-grafito",
  ambar: "bg-ambar-suave text-grafito",
  grafito: "bg-grafito text-white",
};

export function Badge({
  variant = "gris",
  dot,
  children,
  className,
}: {
  variant?: Variante;
  dot?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold leading-none",
        estilos[variant],
        className,
      )}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "grafito" ? "bg-white/80" : "bg-grafito/60",
          )}
        />
      )}
      {children}
    </span>
  );
}
