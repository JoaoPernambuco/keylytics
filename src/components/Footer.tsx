import Link from "next/link";
import { Instagram, MessageCircle, Mail } from "lucide-react";
import { Logo } from "@/components/Logo";
import { siteConfig, whatsappUrl } from "@/lib/site";
import { navLinks } from "@/lib/nav";

const services = [
  "Sistemas de gestión a medida",
  "Automatización de procesos",
  "Dashboards e indicadores",
  "Aplicaciones web y móviles",
  "Integraciones",
  "IA aplicada a procesos",
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-navy-100">
      <div className="mx-auto grid max-w-content gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-8 lg:px-8">
        <div className="flex flex-col gap-4">
          <Logo variant="white" />
          <p className="max-w-xs text-sm leading-relaxed text-navy-200">
            {siteConfig.slogan}
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-navy-300">
            Automatización, sistemas a medida e inteligencia de negocios para
            PyMEs.
          </p>
        </div>

        <nav aria-label="Navegación del pie">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Navegación
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-navy-200 transition-colors hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Servicios
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {services.map((s) => (
              <li key={s}>
                <Link
                  href="#servicios"
                  className="text-navy-200 transition-colors hover:text-white"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Contacto
          </h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-navy-200 transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                {siteConfig.whatsappDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 text-navy-200 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-navy-200 transition-colors hover:text-white"
              >
                <Instagram className="h-4 w-4 shrink-0" />
                Instagram
              </a>
            </li>
            <li>
              <a
                href={siteConfig.url}
                className="inline-flex items-center gap-2 text-navy-200 transition-colors hover:text-white"
              >
                keylytics.com.ar
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-navy-300 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.legalName}. Todos los derechos reservados.
          </p>
          <p>Transformamos procesos en resultados.</p>
        </div>
      </div>
    </footer>
  );
}
