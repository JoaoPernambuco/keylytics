import { cn } from "@/lib/cn";

type LogoProps = {
  variant?: "color" | "white";
  showWordmark?: boolean;
  className?: string;
};

/**
 * Marca institucional Keylytics: isotipo "iK" + wordmark "KEYLYTICS".
 * Placeholder fiel al Brand Book y al logo oficial provisto. El propio Brand
 * Book prevé reemplazar por el vector oficial (SVG/AI/EPS) sin alterar la
 * identidad. Reemplazar los <path> del isotipo por el archivo oficial cuando
 * esté disponible, respetando colores y proporciones.
 */
export function Logo({ variant = "color", showWordmark = true, className }: LogoProps) {
  const white = variant === "white";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 512 512"
        className="h-8 w-8 shrink-0"
        role="img"
        aria-label="Keylytics"
      >
        {white ? (
          <g fill="#FFFFFF">
            <circle cx="178" cy="150" r="40" />
            <path d="M156 212 h44 v206 l-22 22 -22 -18 z" />
            <path d="M304 132 h64 L290 300 258 292 z" />
            <path d="M262 290 L398 434 h-72 L236 344 z" />
          </g>
        ) : (
          <>
            <defs>
              <linearGradient id="logoKGrad" x1="0.15" y1="0.1" x2="0.85" y2="0.95">
                <stop offset="0" stopColor="#0B1F3A" />
                <stop offset="0.55" stopColor="#0B1F3A" />
                <stop offset="1" stopColor="#1D4ED8" />
              </linearGradient>
              <linearGradient id="logoIGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2F5CE6" />
                <stop offset="1" stopColor="#1D4ED8" />
              </linearGradient>
            </defs>
            <circle cx="178" cy="150" r="40" fill="#0B1F3A" />
            <path d="M156 212 h44 v206 l-22 22 -22 -18 z" fill="url(#logoIGrad)" />
            <path d="M304 132 h64 L290 300 258 292 z" fill="#0B1F3A" />
            <path d="M262 290 L398 434 h-72 L236 344 z" fill="url(#logoKGrad)" />
          </>
        )}
      </svg>
      {showWordmark && (
        <span
          className={cn(
            "text-lg font-bold tracking-tight",
            white ? "text-white" : "text-navy"
          )}
        >
          KEYLYTICS
        </span>
      )}
    </span>
  );
}
