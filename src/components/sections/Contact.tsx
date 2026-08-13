import { MessageCircle, Mail, Clock } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig, whatsappUrl } from "@/lib/site";

export function Contact() {
  return (
    <section id="contacto" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="flex flex-col gap-6">
            <Reveal>
              <span className="inline-flex items-center rounded-full bg-electric-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-electric-700">
                Contacto
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-balance text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Contanos qué necesitás. Nosotros diseñamos la solución.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-pretty text-lg leading-relaxed text-navy-500">
                Escribinos por WhatsApp o completá el formulario. Te
                respondemos para entender tu caso y proponerte el mejor camino.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex flex-col gap-3">
                <Button href={whatsappUrl()} variant="whatsapp" size="lg" className="w-full sm:w-auto">
                  <MessageCircle className="h-5 w-5" />
                  Escribir por WhatsApp
                </Button>
                <div className="mt-2 flex flex-col gap-3 text-sm text-navy-600">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center gap-2 hover:text-navy"
                  >
                    <Mail className="h-4 w-4 text-electric" />
                    {siteConfig.email}
                  </a>
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-electric" />
                    {siteConfig.whatsappDisplay}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-electric" />
                    Respondemos en horario comercial.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
