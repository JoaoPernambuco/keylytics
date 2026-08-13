import { Search, ScanSearch, PencilRuler, Rocket, HeartHandshake } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    icon: Search,
    title: "Entendemos",
    text: "Analizamos cómo trabaja hoy tu empresa, sin tecnicismos. Primero el negocio.",
  },
  {
    icon: ScanSearch,
    title: "Detectamos",
    text: "Identificamos tareas, errores y procesos que se pueden mejorar de verdad.",
  },
  {
    icon: PencilRuler,
    title: "Diseñamos",
    text: "Creamos una solución adaptada a tu forma de trabajar, no al revés.",
  },
  {
    icon: Rocket,
    title: "Implementamos",
    text: "Construimos, probamos y ponemos en funcionamiento la solución.",
  },
  {
    icon: HeartHandshake,
    title: "Acompañamos",
    text: "Capacitamos a tu equipo y acompañamos la adopción. Somos socios, no proveedores.",
  },
];

export function Process() {
  return (
    <section id="como-trabajamos" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="Un proceso simple, de principio a fin"
          description="Trabajamos como un socio de tu empresa durante toda la transformación."
        />

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06}>
              <div className="relative flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="text-3xl font-bold text-navy-100">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
