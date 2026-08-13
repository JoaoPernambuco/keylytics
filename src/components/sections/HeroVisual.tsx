import { TrendingUp, CheckCircle2, Clock, Activity } from "lucide-react";

/**
 * Composición visual tecnológica del hero: dashboard + nodos/conexiones.
 * 100% SVG/CSS, sin fotografías de stock ni personas. Elegante y sobrio,
 * coherente con la esencia visual del Brand Book (orden, datos, procesos).
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Panel principal: dashboard */}
      <div className="relative rounded-3xl border border-navy-100 bg-white p-5 shadow-soft-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-navy-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-navy-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-navy-200" />
          </div>
          <span className="text-xs font-medium text-navy-400">Panel de control</span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Kpi
            icon={<Clock className="h-4 w-4" />}
            label="Tiempo ahorrado"
            value="+32 h/mes"
          />
          <Kpi
            icon={<CheckCircle2 className="h-4 w-4" />}
            label="Tareas automáticas"
            value="18"
          />
        </div>

        {/* Gráfico de barras simple */}
        <div className="mt-4 rounded-2xl bg-navy-50/70 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-navy-600">
              Actividad del proceso
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-electric-50 px-2 py-0.5 text-[11px] font-semibold text-electric-700">
              <TrendingUp className="h-3 w-3" /> en tiempo real
            </span>
          </div>
          <div className="flex h-24 items-end gap-2">
            {[38, 55, 42, 68, 60, 82, 74].map((h, i) => (
              <div key={i} className="flex-1">
                <div
                  className="rounded-t-md bg-gradient-to-t from-electric-200 to-electric"
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tarjeta flotante: automatización */}
      <div className="absolute -left-4 bottom-6 hidden rounded-2xl border border-navy-100 bg-white p-3 shadow-soft-lg sm:block">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white">
            <Activity className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold text-navy">Sin errores manuales</p>
            <p className="text-[11px] text-navy-400">Validación automática</p>
          </div>
        </div>
      </div>

      {/* Nodos / conexiones decorativas */}
      <svg
        className="absolute -right-6 -top-6 h-28 w-28 text-electric-300"
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 20 L60 20 L60 60 L100 60"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
        <circle cx="20" cy="20" r="4" fill="#1D4ED8" />
        <circle cx="60" cy="20" r="4" fill="#1D4ED8" />
        <circle cx="60" cy="60" r="4" fill="#1D4ED8" />
        <circle cx="100" cy="60" r="4" fill="#0B1F3A" />
      </svg>
    </div>
  );
}

function Kpi({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-navy-100 p-3.5">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-electric-50 text-electric-700">
        {icon}
      </span>
      <p className="mt-2.5 text-lg font-bold text-navy">{value}</p>
      <p className="text-xs text-navy-400">{label}</p>
    </div>
  );
}
