"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "ol" | "ul";
};

/**
 * Aparición suave al hacer scroll, robusta y sin dependencias:
 * - IntersectionObserver muestra el contenido al entrar en viewport.
 * - Fallback por timeout: si el observer no dispara (o falla el JS de scroll),
 *   el contenido SIEMPRE se muestra. Nunca queda invisible.
 * - Respeta prefers-reduced-motion vía CSS (.reveal).
 */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    io.observe(el);

    // Red de seguridad: si por algún motivo no dispara, mostrar igual.
    const fallback = window.setTimeout(() => setShown(true), 900);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <Tag
      // @ts-expect-error ref genérico para distintos tags
      ref={ref}
      className={cn("reveal", shown && "reveal-in", className)}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  );
}
