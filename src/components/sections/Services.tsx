import {
  LayoutGrid,
  Workflow,
  BarChart3,
  Smartphone,
  Blocks,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const services = [
  {
    icon: LayoutGrid,
    title: "Sistemas de gestión a medida",
    problem: "Tu operación no entra en un software genérico.",
    benefit:
      "Un sistema pensado para cómo trabaja tu empresa: ordena la información, reemplaza planillas sueltas y deja todo en un solo lugar.",
  },
  {
    icon: Workflow,
    title: "Automatización de procesos",
    problem: "Tareas repetitivas que consumen horas todos los días.",
    benefit:
      "Automatizamos cargas, controles y avisos para que tu equipo dedique el tiempo a lo que realmente importa, con menos errores.",
  },
  {
    icon: BarChart3,
    title: "Dashboards e indicadores",
    problem: "Decisiones tomadas sin datos claros ni a tiempo.",
    benefit:
      "Tableros simples que muestran cómo va el negocio en tiempo real, para que sepas qué está pasando sin pedir reportes.",
  },
  {
    icon: Smartphone,
    title: "Aplicaciones web y móviles",
    problem: "Tu equipo necesita trabajar desde cualquier lugar.",
    benefit:
      "Aplicaciones a medida, rápidas y fáciles de usar, para gestionar tu operación desde la computadora o el celular.",
  },
  {
    icon: Blocks,
    title: "Integraciones",
    problem: "Varios sistemas que no se hablan entre sí.",
    benefit:
      "Conectamos tus herramientas actuales para que la información fluya sola y dejes de cargar lo mismo dos veces.",
  },
  {
    icon: Sparkles,
    title: "IA aplicada a procesos",
    problem: "Tareas que dependen de leer, clasificar o resumir información.",
    benefit:
      "Incorporamos inteligencia artificial solo cuando aporta valor real: para agilizar procesos concretos, no por moda.",
  },
];

export function Services() {
  return (
    <section id="servicios" className="scroll-mt-20 bg-navy-50/50 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Servicios"
          title="Lo que hacemos, explicado por lo que resolvés"
          description="No vendemos tecnología por tecnología. Cada servicio existe para eliminar un problema concreto y dejar un beneficio medible."
        />

        <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 0.05}>
              <article className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-7 shadow-soft transition-all hover:-translate-y-1 hover:shadow-soft-lg">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-electric">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm font-medium text-navy-400">{s.problem}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-600">
                  {s.benefit}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-electric opacity-0 transition-opacity group-hover:opacity-100">
                  Ver cómo se aplica <ArrowRight className="h-4 w-4" />
                </span>
              </article>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
