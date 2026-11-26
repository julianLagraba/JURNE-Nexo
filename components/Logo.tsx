import { cn } from "@/lib/utils";

export function Logo({
  size = "md",
  className,
  conEtiqueta = true,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
  conEtiqueta?: boolean;
}) {
  const caja = { sm: "h-6 w-6", md: "h-8 w-8", lg: "h-10 w-10" }[size];
  const texto = { sm: "text-base", md: "text-lg", lg: "text-xl" }[size];
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className={cn("shrink-0", caja)} aria-hidden="true">
        <svg viewBox="0 0 32 32" className="h-full w-full">
          <rect x="1.5" y="1.5" width="29" height="29" rx="8.5" fill="#42474E" />
          <circle cx="12" cy="16" r="3.6" fill="#EAE3F5" />
          <circle cx="20" cy="16" r="3.6" fill="#E2E6FB" />
          <path d="M14 16h4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
      {conEtiqueta && (
        <span
          className={cn("titulo-editorial leading-none tracking-tight text-grafito", texto)}
        >
          NEXO
        </span>
      )}
    </span>
  );
}
