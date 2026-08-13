export const siteConfig = {
  name: "Keylytics",
  legalName: "Keylytics",
  slogan: "Transformamos procesos en resultados.",
  title: "Keylytics | Automatización y sistemas a medida para PyMEs",
  description:
    "Transformamos procesos manuales en soluciones digitales. Automatización, sistemas a medida, aplicaciones y dashboards diseñados alrededor de tu negocio.",
  // Dominio canónico oficial (keylytics.com.ar).
  url: "https://keylytics.com.ar",
  locale: "es_AR",
  // Canal oficial de WhatsApp.
  whatsappNumber: "5491123105671",
  whatsappDisplay: "+54 9 11 2310 5671",
  whatsappMessage:
    "Hola, vi la página de Keylytics y quisiera consultar por una solución para mi empresa.",
  // Canal oficial de Instagram.
  instagram: "https://www.instagram.com/keylytics",
  // Aún no hay email de contacto oficial: el canal principal es WhatsApp.
  email: null as string | null,
} as const;

export function whatsappUrl(message: string = siteConfig.whatsappMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
