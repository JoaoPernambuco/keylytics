import {
  Repeat,
  ShieldCheck,
  Gauge,
  Clock3,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const benefits = [
  { icon: Repeat, title: "Menos tareas repetitivas", text: "El trabajo manual se automatiza." },
  { icon: ShieldCheck, title: "Menos errores", text: "Validaciones que evitan retrabajo." },
  { icon: Gauge, title: "Más control", text: "Sabés qué pasa en cada proceso." },
  { icon: Clock3, title: "Información en tiempo real", text: "Datos actualizados, no reportes tardíos." },
  { icon: Lightbulb, title: "Mejores decisiones", text: "Indicadores claros para decidir." },
  { icon: TrendingUp, title: "Más tiempo para crecer", text: "Foco en hacer crecer el negocio." },
];

export function Benefits() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0 grid-pattern-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-electric-600/20 blur-3xl" />

      <Container className="relative">
        <SectionHeading
          eyebrow="Beneficios"
          invert
          title="Lo que tu empresa gana"
          description="La tecnología es el medio. Estos son los resultados que buscamos en cada solución."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal as="li" key={b.title} delay={(i % 3) * 0.05}>
              <div className="flex h-full flex-col gap-3 bg-navy-950 p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-electric/15 text-electric-200">
                  <b.icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-white">{b.title}</h3>
                <p className="text-sm leading-relaxed text-navy-200">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
