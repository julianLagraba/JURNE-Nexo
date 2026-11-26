import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-card border border-dashed border-gris-perla bg-lavanda-palida/40 px-6 py-14 text-center",
        className,
      )}
    >
      <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-panel bg-white text-grafito-suave shadow-card">
        {icon}
      </div>
      <h3 className="text-[15px] font-semibold text-grafito">{title}</h3>
      {description && (
        <p className="max-w-sm text-sm text-grafito-suave">{description}</p>
      )}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
