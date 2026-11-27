import { cn } from "@/lib/utils";
import { iniciales } from "@/lib/utils";

const tonos = [
  "bg-lavanda-pastel text-grafito",
  "bg-azul-hielo text-grafito",
  "bg-gris-perla text-grafito",
];

function tonoDe(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return tonos[h % tonos.length];
}

export function Avatar({
  nombre,
  id,
  size = "md",
  className,
}: {
  nombre: string;
  id: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "h-8 w-8 text-[11px]",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
  };
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full text-center leading-none font-semibold",
        tonoDe(id),
        sizes[size],
        className,
      )}
    >
      {iniciales(nombre)}
    </span>
  );
}
