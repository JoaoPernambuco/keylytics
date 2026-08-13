"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";

const faqs = [
  {
    q: "¿Trabajan solamente con empresas grandes?",
    a: "No. Trabajamos especialmente con PyMEs. Diseñamos soluciones que se adaptan al tamaño y al momento de cada empresa, sin sumar complejidad innecesaria.",
  },
  {
    q: "¿Las soluciones son a medida?",
    a: "Sí. Cada solución nace del proceso real de tu empresa. Primero entendemos cómo trabajás y después diseñamos algo pensado para eso, no un producto genérico.",
  },
  {
    q: "¿Puedo seguir utilizando mis sistemas actuales?",
    a: "En la mayoría de los casos, sí. Podemos integrar y conectar las herramientas que ya usás para que la información fluya entre ellas, en lugar de reemplazar todo de golpe.",
  },
  {
    q: "¿Pueden reemplazar procesos que hoy manejo con Excel?",
    a: "Sí. Muchos de nuestros proyectos empiezan justamente ahí: ordenar y digitalizar lo que hoy vive en planillas, reduciendo errores y dependencia de una sola persona.",
  },
  {
    q: "¿Necesito saber de tecnología?",
    a: "No. Hablamos en términos de negocio, sin tecnicismos. Nuestro trabajo es que la tecnología sea simple de usar para vos y para tu equipo.",
  },
  {
    q: "¿Cómo comienza un proyecto?",
    a: "Empieza con una conversación para entender cómo trabajás hoy. A partir de ahí detectamos oportunidades de mejora y te proponemos una solución adaptada a tu negocio.",
  },
  {
    q: "¿Brindan capacitación?",
    a: "Sí. Capacitamos a tu equipo y acompañamos la adopción de la solución. Trabajamos como socios durante toda la transformación, no como un proveedor distante.",
  },
  {
    q: "¿Pueden conectar sistemas que hoy funcionan separados?",
    a: "Sí. Integrar sistemas que no se hablan entre sí es una de las cosas que más hacemos, para que dejes de cargar la misma información en varios lugares.",
  },
  {
    q: "¿Es necesario cambiar todo lo que usa mi empresa?",
    a: "No. Avanzamos de forma progresiva y por prioridades. Buscamos mejorar lo que más impacto tiene primero, cuidando la operación diaria de tu empresa.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-20 bg-navy-50/50 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Respuestas claras, sin vueltas"
          description="Si tenés otra duda, escribinos y la charlamos."
        />

        <div className="mx-auto mt-14 max-w-3xl divide-y divide-navy-100 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-navy-50/60"
                  >
                    <span className="text-base font-semibold text-navy">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-electric transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  hidden={!isOpen}
                  className="px-6 pb-5 text-sm leading-relaxed text-navy-600"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
