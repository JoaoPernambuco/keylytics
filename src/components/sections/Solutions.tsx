"use client";

import { useId, useRef, useState } from "react";
import {
  Users,
  Wallet,
  Receipt,
  Landmark,
  Package,
  Factory,
  CalendarClock,
  UserCog,
  Check,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";

type Area = {
  id: string;
  icon: typeof Users;
  label: string;
  headline: string;
  before: string;
  after: string[];
};

const areas: Area[] = [
  {
    id: "clientes",
    icon: Users,
    label: "Gestión de clientes",
    headline: "Toda la relación con tus clientes en un solo lugar",
    before: "Contactos en planillas, mails y agendas personales que no se comparten.",
    after: [
      "Historial completo de cada cliente centralizado",
      "Seguimiento de oportunidades y pendientes",
      "Menos dependencia de la memoria de una persona",
    ],
  },
  {
    id: "cobranzas",
    icon: Wallet,
    label: "Cobranzas",
    headline: "Saber quién te debe, cuánto y desde cuándo",
    before: "Deudas controladas a mano, avisos que se olvidan y plata que se demora.",
    after: [
      "Estado de deuda actualizado automáticamente",
      "Recordatorios y avisos automáticos",
      "Menos morosidad y mejor flujo de caja",
    ],
  },
  {
    id: "facturacion",
    icon: Receipt,
    label: "Facturación",
    headline: "Facturar más rápido y sin errores de carga",
    before: "Datos que se cargan dos o tres veces y comprobantes difíciles de encontrar.",
    after: [
      "Emisión ágil a partir de la información ya cargada",
      "Comprobantes ordenados y accesibles",
      "Menos errores y menos retrabajo",
    ],
  },
  {
    id: "tesoreria",
    icon: Landmark,
    label: "Tesorería",
    headline: "Ver el dinero que entra y sale con claridad",
    before: "Ingresos y egresos dispersos, sin una foto clara de la caja.",
    after: [
      "Flujo de fondos consolidado",
      "Previsión de pagos y cobros",
      "Decisiones financieras con información real",
    ],
  },
  {
    id: "stock",
    icon: Package,
    label: "Stock",
    headline: "Controlar inventario sin sorpresas",
    before: "Faltantes que aparecen tarde y stock inmovilizado que nadie ve.",
    after: [
      "Inventario actualizado en tiempo real",
      "Alertas de mínimos y quiebres",
      "Menos capital atado a mercadería parada",
    ],
  },
  {
    id: "produccion",
    icon: Factory,
    label: "Producción",
    headline: "Seguir cada etapa del proceso productivo",
    before: "Órdenes en papel y avances que se consultan preguntando.",
    after: [
      "Estado de cada orden visible para todos",
      "Trazabilidad de las etapas",
      "Detección temprana de cuellos de botella",
    ],
  },
  {
    id: "turnos",
    icon: CalendarClock,
    label: "Turnos y agenda",
    headline: "Organizar turnos y agenda sin superposiciones",
    before: "Agenda en papel o en un chat, con turnos que se pisan.",
    after: [
      "Reservas y turnos centralizados",
      "Recordatorios automáticos a los clientes",
      "Menos ausencias y menos huecos",
    ],
  },
  {
    id: "rrhh",
    icon: UserCog,
    label: "Recursos Humanos",
    headline: "Digitalizar la gestión del equipo",
    before: "Legajos, licencias y novedades repartidos en carpetas y mensajes.",
    after: [
      "Información del personal ordenada",
      "Solicitudes y novedades en un flujo claro",
      "Menos tareas administrativas manuales",
    ],
  },
];

export function Solutions() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = areas.length - 1;
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const current = areas[active];

  return (
    <section id="soluciones" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Soluciones"
          title="Procesos que podemos transformar"
          description="Elegí un área de tu empresa y mirá cómo se puede pasar de un proceso manual a uno digital, ordenado y bajo control."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-8">
          {/* Selector de áreas */}
          <div
            role="tablist"
            aria-label="Áreas de la empresa"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {areas.map((a, i) => {
              const selected = i === active;
              return (
                <button
                  key={a.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`${baseId}-tab-${a.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${a.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={[
                    "inline-flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all lg:w-full",
                    selected
                      ? "border-electric bg-electric text-white shadow-soft"
                      : "border-navy-100 bg-white text-navy-600 hover:border-navy-200 hover:bg-navy-50",
                  ].join(" ")}
                >
                  <a.icon className="h-5 w-5 shrink-0" />
                  {a.label}
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div
            role="tabpanel"
            id={`${baseId}-panel-${current.id}`}
            aria-labelledby={`${baseId}-tab-${current.id}`}
            tabIndex={0}
            className="rounded-3xl border border-navy-100 bg-navy-50/40 p-7 shadow-soft sm:p-10"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white">
              <current.icon className="h-7 w-7" />
            </span>
            <h3 className="mt-5 text-2xl font-bold text-navy">{current.headline}</h3>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-navy-400">
                  Situación actual
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {current.before}
                </p>
              </div>
              <div className="rounded-2xl border border-electric-100 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-electric-700">
                  Con Keylytics
                </p>
                <ul className="mt-2 flex flex-col gap-2">
                  {current.after.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-navy-700"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
