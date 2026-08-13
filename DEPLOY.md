# Guía de despliegue — DonWeb → Vercel → keylytics.com.ar

Arquitectura: **Dominio (DonWeb) → Código (GitHub) → App (Next.js) → Hosting (Vercel) → keylytics.com.ar**

El dominio `keylytics.com.ar` **ya está comprado y activo en DonWeb**. No hay que
comprar dominio ni contratar hosting adicional. Solo se conecta el dominio
existente a Vercel.

> ⚠️ Los cambios de DNS los hacés vos manualmente en DonWeb, después de revisar
> estas instrucciones. Este proyecto **no** modifica DNS, nameservers ni registros
> MX/TXT automáticamente.

---

## 1. Subir el código a GitHub

Si todavía no está en GitHub:

```bash
git init
git add .
git commit -m "Sitio web corporativo Keylytics"
git branch -M main
git remote add origin https://github.com/<usuario>/keylytics.git
git push -u origin main
```

## 2. Importar el proyecto en Vercel

1. Entrá a https://vercel.com y logueate (podés usar tu cuenta de GitHub).
2. **Add New → Project → Import** el repositorio `keylytics`.
3. Vercel detecta Next.js automáticamente. No hace falta cambiar nada:
   - Framework Preset: **Next.js**
   - Build Command: `next build` (por defecto)
   - Output: automático
4. (Opcional) Si más adelante agregás el envío del formulario por email,
   cargá las variables de entorno acá (Settings → Environment Variables).
5. **Deploy**. En ~1 minuto tenés una URL `*.vercel.app` funcionando.

## 3. Primer deployment

Verificá que la URL `https://<proyecto>.vercel.app` cargue bien:
hero, secciones, formulario, botón de WhatsApp y OG image
(`/opengraph-image`).

## 4. Agregar el dominio en Vercel

En el proyecto: **Settings → Domains**.

1. Agregá `keylytics.com.ar`.
2. Agregá `www.keylytics.com.ar`.
3. Elegí cuál es la principal. **Recomendado: `keylytics.com.ar` (raíz)** como
   principal y `www` redirigiendo a la raíz (Vercel ofrece el toggle
   "Redirect to keylytics.com.ar").

Cuando agregás cada dominio, **Vercel te muestra los valores DNS exactos** que
tenés que cargar. Usá **esos valores** (no genéricos). Suelen ser:

| Dominio                | Tipo  | Nombre / Host | Valor (lo indica Vercel)         |
|------------------------|-------|---------------|----------------------------------|
| `keylytics.com.ar`     | A     | `@`           | la IP que muestre Vercel (ej. `76.76.21.21`) |
| `www.keylytics.com.ar` | CNAME | `www`         | `cname.vercel-dns.com`           |

> Vercel puede indicar una IP A distinta o pedir un registro diferente.
> **Siempre copiá los valores que Vercel muestre en ese momento** para tu proyecto.

## 5. Configurar los DNS en DonWeb

En el panel de DonWeb → **tu dominio → Zona DNS (o Editor de DNS)**:

1. **Dominio raíz** (`keylytics.com.ar`): creá/editá el registro **A** del host
   `@` con la IP que te dio Vercel.
2. **www**: creá un registro **CNAME** para `www` apuntando a
   `cname.vercel-dns.com` (o el valor que indique Vercel).
3. **Guardá** los cambios.

### Qué NO tocar en DonWeb

- ❌ No cambies los **nameservers** (a menos que elijas la opción de nameservers
  de Vercel; con A + CNAME no hace falta).
- ❌ No borres ni modifiques registros **MX** (correo).
- ❌ No borres ni modifiques registros **TXT** (SPF/DKIM/verificaciones) ni otros
  registros existentes de otros servicios.
- ✅ Solo agregás/editás el registro **A** de `@` y el **CNAME** de `www`.

## 6. Verificación y propagación

1. Volvé a Vercel → **Settings → Domains**. Cuando el DNS propague, los dominios
   pasan a estado **Valid Configuration** (puede tardar de minutos a algunas horas).
2. Vercel emite el **certificado HTTPS** automáticamente (Let's Encrypt).
   Verificá que `https://keylytics.com.ar` cargue con el candado.
3. Probá que `https://www.keylytics.com.ar` **redirija** a la principal.
4. Comprobá que ambos vayan por HTTPS (Vercel fuerza el redirect de HTTP→HTTPS).

## 7. Consistencia del dominio canónico

El sitio usa `https://keylytics.com.ar` como **dominio canónico**
(en `src/lib/site.ts`, campo `url`), lo que alimenta `canonical`, `sitemap`,
Open Graph y metadata.

Si decidís usar **`www` como principal**, cambiá una sola línea:

```ts
// src/lib/site.ts
url: "https://www.keylytics.com.ar",
```

y volvé a deployar. Con eso, canonical, sitemap y OG quedan consistentes.

## 8. Checklist final

- [ ] `https://keylytics.com.ar` carga por HTTPS.
- [ ] `https://www.keylytics.com.ar` redirige a la principal.
- [ ] El botón y el formulario abren WhatsApp con el mensaje correcto.
- [ ] La preview al compartir el link (WhatsApp/LinkedIn) muestra la OG image.
- [ ] `keylytics.com.ar/sitemap.xml` y `/robots.txt` responden.
