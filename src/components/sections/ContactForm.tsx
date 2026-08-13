"use client";

import { useState } from "react";
import { Send, MessageCircle } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/lib/site";

type Fields = {
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  proceso: string;
  mensaje: string;
};

type Errors = Partial<Record<keyof Fields | "form", string>>;

const initial: Fields = {
  nombre: "",
  empresa: "",
  email: "",
  telefono: "",
  proceso: "",
  mensaje: "",
};

const procesos = [
  "Gestión de clientes",
  "Cobranzas",
  "Facturación",
  "Tesorería",
  "Stock",
  "Producción",
  "Turnos y agenda",
  "Recursos Humanos",
  "Automatización administrativa",
  "Dashboards e indicadores",
  "Integración de sistemas",
  "Otro / no estoy seguro",
];

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [values, setValues] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  // Honeypot anti-spam (debe quedar vacío).
  const [honey, setHoney] = useState("");

  function update<K extends keyof Fields>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(v: Fields): Errors {
    const e: Errors = {};
    if (!v.nombre.trim()) e.nombre = "Ingresá tu nombre.";
    if (!v.empresa.trim()) e.empresa = "Ingresá el nombre de tu empresa.";
    if (!v.email.trim()) e.email = "Ingresá tu email.";
    else if (!emailRe.test(v.email.trim())) e.email = "Ingresá un email válido.";
    if (!v.proceso) e.proceso = "Elegí el proceso que querés mejorar.";
    if (!v.mensaje.trim() || v.mensaje.trim().length < 10)
      e.mensaje = "Contanos un poco más (mínimo 10 caracteres).";
    return e;
  }

  function buildMessage(v: Fields) {
    return [
      "Hola, quiero consultar por una solución para mi empresa.",
      "",
      `Nombre: ${v.nombre}`,
      `Empresa: ${v.empresa}`,
      `Email: ${v.email}`,
      v.telefono ? `Teléfono: ${v.telefono}` : null,
      `Proceso a mejorar: ${v.proceso}`,
      "",
      `Mensaje: ${v.mensaje}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Si el honeypot tiene contenido, es un bot: cortamos silenciosamente.
    if (honey) return;

    const eNew = validate(values);
    setErrors(eNew);
    if (Object.keys(eNew).length > 0) {
      const first = Object.keys(eNew)[0];
      document.getElementById(first)?.focus();
      return;
    }

    setSubmitting(true);
    // Sin backend: la consulta se entrega por WhatsApp (canal real, no simulado).
    const url = whatsappUrl(buildMessage(values));
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitting(false);
  }

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    "Consulta desde keylytics.com.ar"
  )}&body=${encodeURIComponent(buildMessage(values))}`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-navy-100 bg-navy-50/40 p-6 shadow-soft sm:p-8"
      aria-label="Formulario de contacto"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="nombre"
          label="Nombre"
          value={values.nombre}
          onChange={(v) => update("nombre", v)}
          error={errors.nombre}
          autoComplete="name"
          required
        />
        <Field
          id="empresa"
          label="Empresa"
          value={values.empresa}
          onChange={(v) => update("empresa", v)}
          error={errors.empresa}
          autoComplete="organization"
          required
        />
        <Field
          id="email"
          label="Email"
          type="email"
          value={values.email}
          onChange={(v) => update("email", v)}
          error={errors.email}
          autoComplete="email"
          required
        />
        <Field
          id="telefono"
          label="Teléfono"
          type="tel"
          value={values.telefono}
          onChange={(v) => update("telefono", v)}
          error={errors.telefono}
          autoComplete="tel"
          hint="Opcional"
        />
      </div>

      <div className="mt-5">
        <label htmlFor="proceso" className="mb-1.5 block text-sm font-semibold text-navy">
          ¿Qué proceso necesitás mejorar? <span className="text-electric">*</span>
        </label>
        <select
          id="proceso"
          value={values.proceso}
          onChange={(e) => update("proceso", e.target.value)}
          aria-invalid={!!errors.proceso}
          aria-describedby={errors.proceso ? "proceso-error" : undefined}
          required
          className="h-12 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy shadow-sm outline-none transition focus:border-electric focus:ring-2 focus:ring-electric/30"
        >
          <option value="" disabled>
            Elegí una opción
          </option>
          {procesos.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        {errors.proceso && (
          <p id="proceso-error" className="mt-1.5 text-sm text-red-600">
            {errors.proceso}
          </p>
        )}
      </div>

      <div className="mt-5">
        <label htmlFor="mensaje" className="mb-1.5 block text-sm font-semibold text-navy">
          Mensaje <span className="text-electric">*</span>
        </label>
        <textarea
          id="mensaje"
          value={values.mensaje}
          onChange={(e) => update("mensaje", e.target.value)}
          rows={4}
          aria-invalid={!!errors.mensaje}
          aria-describedby={errors.mensaje ? "mensaje-error" : undefined}
          required
          placeholder="Contanos brevemente cómo trabajás hoy y qué te gustaría mejorar."
          className="w-full resize-y rounded-xl border border-navy-200 bg-white px-3.5 py-3 text-sm text-navy shadow-sm outline-none transition placeholder:text-navy-300 focus:border-electric focus:ring-2 focus:ring-electric/30"
        />
        {errors.mensaje && (
          <p id="mensaje-error" className="mt-1.5 text-sm text-red-600">
            {errors.mensaje}
          </p>
        )}
      </div>

      {/* Honeypot: oculto para usuarios, visible para bots */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">No completar</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honey}
          onChange={(e) => setHoney(e.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-electric px-6 text-sm font-semibold text-white shadow-soft transition hover:bg-electric-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 disabled:opacity-70"
      >
        {submitting ? (
          "Abriendo WhatsApp…"
        ) : (
          <>
            <Send className="h-4 w-4" />
            Enviar consulta por WhatsApp
          </>
        )}
      </button>

      <p className="mt-3 text-center text-xs text-navy-400">
        Al enviar, se abre WhatsApp con tu consulta ya redactada. ¿Preferís email?{" "}
        <a href={mailtoHref} className="font-semibold text-electric hover:underline">
          Enviar por email
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  required,
  hint,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  hint?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy">
        {label}{" "}
        {required ? (
          <span className="text-electric">*</span>
        ) : hint ? (
          <span className="font-normal text-navy-400">({hint})</span>
        ) : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        required={required}
        autoComplete={autoComplete}
        className="h-12 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy shadow-sm outline-none transition placeholder:text-navy-300 focus:border-electric focus:ring-2 focus:ring-electric/30"
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
