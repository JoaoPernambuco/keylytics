import {
  FileSpreadsheet,
  MessageSquare,
  UserRound,
  Search,
  AlertTriangle,
  Unplug,
} from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const problems = [
  {
    icon: FileSpreadsheet,
    quote: "“Todo está en Excel.”",
    text: "Planillas que se duplican, se pisan y nadie sabe cuál es la versión final.",
  },
  {
    icon: MessageSquare,
    quote: "“Hacemos el seguimiento por WhatsApp.”",
    text: "Información importante que se pierde entre chats y mensajes sueltos.",
  },
  {
    icon: UserRound,
    quote: "“Dependemos de una sola persona.”",
    text: "Si esa persona falta, el proceso se frena. El conocimiento no está en la empresa.",
  },
  {
    icon: Search,
    quote: "“Perdemos tiempo buscando información.”",
    text: "Datos dispersos en carpetas, mails y sistemas que no se hablan entre sí.",
  },
  {
    icon: AlertTriangle,
    quote: "“Los errores nos cuestan dinero.”",
    text: "Cargas manuales, retrabajo y controles repetitivos que igual se escapan.",
  },
  {
    icon: Unplug,
    quote: "“No sabemos qué está pasando en el negocio.”",
    text: "Sin indicadores claros, las decisiones se toman a ciegas o demasiado tarde.",
  },
];

export function Problems() {
  return (
    <section id="problemas" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="El problema"
          title="Cuando el negocio crece, los procesos manuales no acompañan"
          description="Las empresas no fracasan por falta de esfuerzo. Fracasan cuando sus procesos se vuelven más grandes que ellas. ¿Te suena alguna de estas frases?"
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal as="li" key={p.quote} delay={i * 0.05}>
              <div className="group h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-soft-lg">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-600 transition-colors group-hover:bg-electric-50 group-hover:text-electric-700">
                  <p.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-base font-semibold text-navy">{p.quote}</p>
                <p className="mt-2 text-sm leading-relaxed text-navy-500">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-12 max-w-2xl text-balance text-center text-lg font-medium text-navy-600">
            Cada minuto invertido en tareas repetitivas es un minuto que deja de
            invertirse en hacer crecer tu negocio.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
