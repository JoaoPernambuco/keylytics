import { Clock, ShieldCheck, Gauge, Sliders, Lightbulb, Workflow } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const outcomes = [
  { icon: Clock, label: "Ahorrar tiempo" },
  { icon: ShieldCheck, label: "Reducir errores" },
  { icon: Gauge, label: "Mejorar productividad" },
  { icon: Sliders, label: "Aumentar el control" },
  { icon: Lightbulb, label: "Mejorar decisiones" },
  { icon: Workflow, label: "Simplificar procesos" },
];

export function About() {
  return (
    <section
      id="nosotros"
      className="relative scroll-mt-20 overflow-hidden bg-white py-20 sm:py-28"
    >
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-navy-100 bg-navy-950 px-6 py-14 text-white sm:px-12 sm:py-20">
          {/* Isotipo como marca de agua (uso permitido por el Brand Book) */}
          <svg
            viewBox="0 0 512 512"
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 text-white/[0.04] sm:h-96 sm:w-96"
            fill="currentColor"
          >
            <circle cx="178" cy="150" r="40" />
            <path d="M156 212 h44 v206 l-22 22 -22 -18 z" />
            <path d="M304 132 h64 L290 300 258 292 z" />
            <path d="M262 290 L398 434 h-72 L236 344 z" />
          </svg>

          <div className="relative max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-electric-100">
                Nosotros
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 text-balance text-3xl font-bold leading-tight sm:text-4xl">
                Primero entendemos el negocio.
                <br />
                Después diseñamos la solución.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-navy-100">
                En Keylytics ayudamos a las empresas a trabajar mejor mediante
                automatización, sistemas a medida e inteligencia de negocios. La
                tecnología es el medio; los resultados son el objetivo. Cada
                solución nace del proceso, nunca de la tecnología.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-navy-300">
                Cada solución debe ayudar a conseguir alguno de estos resultados
              </p>
            </Reveal>

            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {outcomes.map((o, i) => (
                <Reveal as="li" key={o.label} delay={0.15 + i * 0.04}>
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                    <o.icon className="h-5 w-5 shrink-0 text-electric-200" />
                    <span className="text-sm font-medium text-white">{o.label}</span>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.25}>
              <p className="mt-10 text-2xl font-bold text-white">
                Transformamos procesos en resultados.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
