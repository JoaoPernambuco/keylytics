# Keylytics — Sitio web corporativo

Sitio web oficial de **Keylytics**, consultora tecnológica para PyMEs.
_Transformamos procesos en resultados._

Construido con **Next.js (App Router) + TypeScript + Tailwind CSS + Lucide + Framer Motion**, listo para producción en **Vercel** y para conectar el dominio **keylytics.com.ar**.

## Stack

- Next.js 15 (App Router, componentes server por defecto)
- TypeScript (strict)
- Tailwind CSS 3
- lucide-react (iconografía outline)
- framer-motion (animaciones discretas, respeta `prefers-reduced-motion`)

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # ESLint (next/core-web-vitals)
npm run typecheck  # tsc --noEmit
npm run build      # build de producción
```

## Estructura

```
src/
  app/
    layout.tsx           Metadata, SEO, JSON-LD, fuentes, skip-link
    page.tsx             Composición de secciones
    globals.css          Estilos base + patrones de grilla
    icon.svg             Favicon (isotipo K)
    apple-icon.tsx       Apple touch icon (generado)
    opengraph-image.tsx  Imagen Open Graph 1200×630 (generada)
    sitemap.ts / robots.ts / manifest.ts
  components/
    Header, Footer, WhatsAppFloat, Logo
    ui/                  Button, Section, Reveal
    sections/            Hero, Problems, Services, Solutions, Benefits,
                         Process, Examples, About, Faq, Contact
  lib/
    site.ts              Configuración central (dominio, WhatsApp, etc.)
    nav.ts / cn.ts
public/brand/            Isotipo SVG (color y blanco)
```

## Identidad de marca (Brand Book)

- **Azul Principal oficial:** `#0B1F3A` (token `navy`).
- **Azul eléctrico de acento** (derivado del isotipo): `#1D4ED8` (token `electric`).
- Estética minimalista, premium, mucho espacio en blanco, bordes redondeados,
  sombras suaves, iconografía outline. Sin robots, neón, estética gamer ni fotos
  de stock.
- Copy en español de Argentina (voseo), foco en el problema del cliente y los
  beneficios, no en la tecnología.

## Formulario de contacto (sin backend)

Por pedido explícito, **no se usa Supabase ni base de datos**. El formulario:

- valida en el cliente (campos requeridos, email, longitud mínima),
- muestra errores accesibles y tiene protección anti-spam (honeypot),
- **al enviar, entrega la consulta por WhatsApp** (canal real y oficial) con el
  mensaje ya redactado, y ofrece alternativa por email (`mailto:`).

> No se simula ningún envío a un backend inexistente. Si en el futuro se quiere
> recibir los mensajes por email/servidor, ver `INTEGRACIONES-PENDIENTES` abajo.

### INTEGRACIONES-PENDIENTES

Para recibir los envíos del formulario en un servidor (opcional):

1. Crear una API route (`src/app/api/contact/route.ts`) que reciba el POST.
2. Enviar el email con un proveedor (Resend, SendGrid, etc.) usando una API key
   en variables de entorno de Vercel.
3. Cambiar el `onSubmit` de `ContactForm.tsx` para hacer `fetch("/api/contact")`
   y mostrar estado de éxito/error real.

## Deploy en Vercel + dominio DonWeb

Ver **[`DEPLOY.md`](./DEPLOY.md)** para la guía paso a paso
**DonWeb → Vercel → keylytics.com.ar**.

## Placeholders a confirmar

- **Usuario real de Instagram** (`siteConfig.instagram` en `src/lib/site.ts`).
- **Email de contacto** (`siteConfig.email`) — hoy `hola@keylytics.com.ar`.
- **Logo/isotipo vectorial oficial**: el SVG actual es una reconstrucción fiel
  al logo provisto y al Brand Book. Cuando exista el archivo oficial (SVG/AI/EPS),
  reemplazar los `<path>` en `src/components/Logo.tsx`, `src/app/icon.svg`,
  `src/app/opengraph-image.tsx` y `public/brand/`, respetando colores y
  proporciones (el Brand Book ya prevé este reemplazo).
