import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface TimelineItem {
  id: string;
  icon: ReactNode;
  titulo: string;
  detalle?: string;
  tiempo: string;
  href?: string;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative">
      {items.map((item, i) => {
        const esUltimo = i === items.length - 1;
        const cuerpo = (
          <>
            <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-white text-grafito-suave ring-1 ring-gris-perla">
              {item.icon}
            </span>
            <div className="min-w-0 flex-1 pb-5">
              <p className="text-sm font-medium leading-snug text-grafito">
                {item.titulo}
              </p>
              {item.detalle && (
                <p className="mt-0.5 text-sm text-grafito-suave">{item.detalle}</p>
              )}
              <p className="mt-1 text-xs text-grafito-tenue">{item.tiempo}</p>
            </div>
          </>
        );

        return (
          <li key={item.id} className="relative flex gap-3">
            {!esUltimo && (
              <span
                aria-hidden="true"
                className="absolute left-[18px] top-9 bottom-0 w-px -translate-x-1/2 bg-gris-perla"
              />
            )}
            {item.href ? (
              <Link
                href={item.href}
                className="group flex w-full gap-3 rounded-control -m-1 p-1 transition-colors hover:bg-lavanda-palida/50"
              >
                {cuerpo}
              </Link>
            ) : (
              <div className={cn("flex w-full gap-3")}>{cuerpo}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
