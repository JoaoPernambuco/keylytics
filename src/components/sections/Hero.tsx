import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { HeroVisual } from "@/components/sections/HeroVisual";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-navy-50/40 pt-28 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-electric-100/40 blur-3xl" />

      <Container className="relative pb-16 sm:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="flex flex-col items-start gap-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-navy-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-navy-600 shadow-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                Consultora tecnológica para PyMEs
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-6xl">
                ¿Tu empresa sigue funcionando con{" "}
                <span className="text-electric">Excel, papel y WhatsApp</span>?
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-xl text-pretty text-lg leading-relaxed text-navy-500">
                Transformamos esos procesos manuales en soluciones digitales
                diseñadas alrededor de tu negocio. Menos tareas repetitivas,
                menos errores y la información que necesitás para decidir mejor.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="#contacto" size="lg">
                  Solicitar propuesta
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button href="#soluciones" variant="secondary" size="lg">
                  Conocer soluciones
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="inline-flex items-center gap-2 text-sm text-navy-400">
                <ShieldCheck className="h-4 w-4 text-electric" />
                Primero entendemos tu negocio. Después diseñamos la solución.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="w-full">
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
