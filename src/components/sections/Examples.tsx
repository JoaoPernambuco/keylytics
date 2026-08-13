import { Wallet, Package, FileCog, LineChart, CalendarCheck, Landmark } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const examples = [
  {
    icon: Wallet,
    area: "Cobranzas",
    situation: "Una empresa controla la deuda de sus clientes en una planilla.",
    problem: "Se olvidan avisos, la información queda desactualizada y la cobranza se demora.",
    solution: "Un sistema que centraliza la deuda y automatiza recordatorios.",
    impact: "Cobranza más ágil y mejor previsión de caja.",
  },
  {
    icon: Package,
    area: "Control de stock",
    situation: "El inventario se revisa manualmente cada tanto.",
    problem: "Aparecen faltantes tarde y hay mercadería inmovilizada sin control.",
    solution: "Inventario en tiempo real con alertas de mínimos.",
    impact: "Menos quiebres de stock y menos capital parado.",
  },
  {
    icon: FileCog,
    area: "Automatización administrativa",
    situation: "El equipo carga los mismos datos en varios lugares.",
    problem: "Se pierde tiempo y aparecen errores por la doble carga.",
    solution: "Automatización que conecta los pasos del proceso administrativo.",
    impact: "Menos horas manuales y menos errores.",
  },
  {
    icon: LineChart,
    area: "Dashboards gerenciales",
    situation: "La dirección pide reportes que tardan días en armarse.",
    problem: "Las decisiones llegan tarde y sin una foto clara del negocio.",
    solution: "Un tablero que muestra los indicadores clave en tiempo real.",
    impact: "Decisiones más rápidas y con mejor información.",
  },
  {
    icon: CalendarCheck,
    area: "Agenda para profesionales",
    situation: "Los turnos se gestionan por teléfono y en papel.",
    problem: "Se superponen turnos y hay ausencias sin aviso.",
    solution: "Gestión de turnos con recordatorios automáticos.",
    impact: "Menos ausencias y una agenda más ordenada.",
  },
  {
    icon: Landmark,
    area: "Procesos de tesorería",
    situation: "Los ingresos y egresos se registran en distintos archivos.",
    problem: "No hay una visión consolidada del flujo de fondos.",
    solution: "Un flujo de caja unificado y actualizado.",
    impact: "Mayor control financiero y mejor planificación.",
  },
];

export function Examples() {
  return (
    <section id="ejemplos" className="scroll-mt-20 bg-navy-50/50 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Ejemplos de soluciones"
          title="Situaciones que podemos transformar"
          description="Ejemplos genéricos de procesos donde Keylytics puede intervenir. Cada proyecto se diseña a partir de tu realidad concreta."
        />

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {examples.map((e, i) => (
            <Reveal as="li" key={e.area} delay={(i % 3) * 0.05}>
              <article className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-7 shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric-50 text-electric-700">
                    <e.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-bold text-navy">{e.area}</h3>
                </div>
                <dl className="mt-5 flex flex-1 flex-col gap-3 text-sm">
                  <Row label="Situación" value={e.situation} />
                  <Row label="Problema" value={e.problem} />
                  <Row label="Solución" value={e.solution} />
                  <div className="mt-1 rounded-xl bg-electric-50 p-3">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-electric-700">
                      Impacto esperado
                    </dt>
                    <dd className="mt-1 font-medium text-navy-700">{e.impact}</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-navy-400">
          Los ejemplos son ilustrativos. No representan clientes, métricas ni
          resultados verificados.
        </p>
      </Container>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-navy-400">
        {label}
      </dt>
      <dd className="mt-0.5 leading-relaxed text-navy-600">{value}</dd>
    </div>
  );
}
