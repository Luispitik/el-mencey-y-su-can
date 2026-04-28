'use server';

import { headers } from 'next/headers';
import { Resend } from 'resend';
import { siteConfig } from '@/lib/site-config';

export type ContactState = {
  ok: boolean;
  error?: string;
  message?: string;
};

const FROM = 'El Mencey y Su Can <onboarding@resend.dev>';

// Limites de longitud por campo (defensa input-side).
const LIMITS = {
  nombre: { min: 2, max: 100 },
  telefono: { min: 9, max: 20 },
  email: { min: 5, max: 255 },
  mensaje: { min: 10, max: 3000 },
} as const;

// Regex permisivos pero estrictos:
// - email: validacion practica (no perfecta RFC pero rechaza basura).
// - telefono: solo digitos, espacios, parentesis, guiones, mas inicial.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+]?[\d\s().-]{9,20}$/;

// Anti header injection: cualquier salto de linea en campos de cabecera = spam.
const HAS_NEWLINE_RE = /[\r\n]/;
// Caracteres de control (excepto \t, \r, \n) — stripping en mensaje.
// eslint-disable-next-line no-control-regex
const CTRL_RE = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;

// Heuristica anti-spam para el mensaje. Conservadora — solo bloquea casos obvios.
function looksLikeSpam(mensaje: string): boolean {
  const lower = mensaje.toLowerCase();
  // Mas de 3 URLs es muy raro en una consulta legitima.
  const urlMatches = lower.match(/https?:\/\//g);
  if (urlMatches && urlMatches.length > 3) return true;
  // Etiquetas HTML/script: indicio claro de payload.
  if (/<\s*(script|iframe|object|embed|svg|img|a\b|style|link|meta)\b/i.test(mensaje)) return true;
  // Patrones de SQL injection muy obvios (no exhaustivo, defensa en profundidad).
  if (/\b(union\s+select|drop\s+table|insert\s+into|--\s|;\s*delete\s)/i.test(mensaje)) return true;
  // BCC/CC injection en campos abiertos.
  if (/\b(bcc|cc)\s*:/i.test(mensaje)) return true;
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Rate limit in-memory: 5 envios por hora por IP. Suficiente para sitio
// single-instance en Vercel; si se escala a multi-region conviene Upstash.
type Bucket = { count: number; resetAt: number };
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const buckets = new Map<string, Bucket>();

function checkRateLimit(ip: string): { ok: boolean; retryAfterMin?: number } {
  const now = Date.now();
  const bucket = buckets.get(ip);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { ok: true };
  }
  if (bucket.count >= RATE_LIMIT_MAX) {
    return { ok: false, retryAfterMin: Math.ceil((bucket.resetAt - now) / 60000) };
  }
  bucket.count += 1;
  return { ok: true };
}

// Cleanup oportunista para que el Map no crezca indefinidamente.
function pruneBuckets() {
  if (buckets.size < 1000) return;
  const now = Date.now();
  for (const [k, v] of buckets) if (v.resetAt < now) buckets.delete(k);
}

async function getClientIp(): Promise<string> {
  const h = await headers();
  const xff = h.get('x-forwarded-for');
  if (xff) return xff.split(',')[0]!.trim();
  return h.get('x-real-ip') ?? 'unknown';
}

export async function sendContactEmail(
  _prev: ContactState | undefined,
  formData: FormData
): Promise<ContactState> {
  // Honeypot: campo invisible. Si viene relleno = bot. Devolvemos OK silencioso
  // para no dar pista al atacante.
  if (String(formData.get('website') ?? '').length > 0) {
    return { ok: true, message: '¡Recibido! Te contestaremos hoy mismo desde el taller.' };
  }

  const nombre = String(formData.get('nombre') ?? '').trim();
  const telefono = String(formData.get('telefono') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const mensajeRaw = String(formData.get('mensaje') ?? '').trim();
  // En el mensaje permitimos saltos de linea pero quitamos caracteres de control.
  const mensaje = mensajeRaw.replace(CTRL_RE, '');

  if (!nombre || !telefono || !email || !mensaje) {
    return { ok: false, error: 'Por favor rellena todos los campos para que podamos ayudarte mejor.' };
  }

  // Longitud por campo.
  if (nombre.length < LIMITS.nombre.min || nombre.length > LIMITS.nombre.max) {
    return { ok: false, error: 'El nombre debe tener entre 2 y 100 caracteres.' };
  }
  if (telefono.length < LIMITS.telefono.min || telefono.length > LIMITS.telefono.max) {
    return { ok: false, error: 'Revisa el teléfono (9 a 20 dígitos).' };
  }
  if (email.length > LIMITS.email.max) {
    return { ok: false, error: 'El email es demasiado largo.' };
  }
  if (mensaje.length < LIMITS.mensaje.min || mensaje.length > LIMITS.mensaje.max) {
    return { ok: false, error: 'El mensaje debe tener entre 10 y 3000 caracteres.' };
  }

  // Anti header injection: cualquier salto de linea en nombre/email/telefono.
  if (HAS_NEWLINE_RE.test(nombre) || HAS_NEWLINE_RE.test(email) || HAS_NEWLINE_RE.test(telefono)) {
    return { ok: false, error: 'Formato no válido en uno de los campos.' };
  }

  // Formato email y telefono.
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'El email no parece válido. Revísalo.' };
  }
  if (!PHONE_RE.test(telefono)) {
    return { ok: false, error: 'El teléfono solo puede contener dígitos, espacios y +.' };
  }

  // Anti spam / payload obvio.
  if (looksLikeSpam(mensaje)) {
    return { ok: false, error: 'Tu mensaje contiene contenido que no podemos procesar. Escríbenos por WhatsApp.' };
  }

  // Rate limit por IP.
  pruneBuckets();
  const ip = await getClientIp();
  const rl = checkRateLimit(ip);
  if (!rl.ok) {
    return {
      ok: false,
      error: `Has enviado demasiadas consultas. Vuelve a intentarlo en ~${rl.retryAfterMin} min o escríbenos por WhatsApp.`,
    };
  }

  const apiKey = process.env.RESEND_API;
  if (!apiKey) {
    return {
      ok: false,
      error: 'Configuración de envío incompleta. Escríbenos por WhatsApp mientras lo arreglamos.',
    };
  }

  const resend = new Resend(apiKey);
  const subject = `Consulta web — ${nombre}`;
  const html = `
    <div style="font-family: -apple-system, Segoe UI, sans-serif; color: #2D2517; max-width: 560px; margin: 0 auto; padding: 24px;">
      <h2 style="color: #F37A24; font-size: 20px; margin: 0 0 16px;">Nueva consulta desde la web</h2>
      <p style="margin: 0 0 24px; color: #5a4f3d;">${escapeHtml(nombre)} ha enviado una consulta a través de elmenceyysucan.</p>

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <tr>
          <td style="padding: 8px 0; border-bottom: 1px solid #eee; width: 30%; color: #8a7a5e; font-size: 13px;">Nombre</td>
          <td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>${escapeHtml(nombre)}</strong></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #8a7a5e; font-size: 13px;">Teléfono</td>
          <td style="padding: 8px 0; border-bottom: 1px solid #eee;"><a href="tel:${escapeHtml(telefono)}" style="color: #F37A24; text-decoration: none;">${escapeHtml(telefono)}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; border-bottom: 1px solid #eee; color: #8a7a5e; font-size: 13px;">Email</td>
          <td style="padding: 8px 0; border-bottom: 1px solid #eee;"><a href="mailto:${escapeHtml(email)}" style="color: #F37A24; text-decoration: none;">${escapeHtml(email)}</a></td>
        </tr>
      </table>

      <div style="background: #FEFCF8; border-left: 3px solid #F37A24; padding: 16px 20px; border-radius: 4px;">
        <div style="color: #8a7a5e; font-size: 13px; margin-bottom: 8px;">Mensaje</div>
        <div style="white-space: pre-wrap; line-height: 1.5;">${escapeHtml(mensaje)}</div>
      </div>

      <p style="margin-top: 32px; color: #8a7a5e; font-size: 12px;">
        Responde a este email para contactar directamente con ${escapeHtml(nombre)} (Reply-To configurado).
      </p>
    </div>
  `;

  const text = `Nueva consulta desde la web

Nombre: ${nombre}
Teléfono: ${telefono}
Email: ${email}

${mensaje}

—
Responde a este email para contactar directamente con ${nombre}.`;

  const { error } = await resend.emails.send({
    from: FROM,
    to: [siteConfig.email.toLowerCase()],
    replyTo: email,
    subject,
    html,
    text,
  });

  if (error) {
    return {
      ok: false,
      error: `No pudimos enviar tu consulta. Escríbenos por WhatsApp y lo arreglamos. (${error.message})`,
    };
  }

  return {
    ok: true,
    message: '¡Recibido! Te contestaremos hoy mismo desde el taller.',
  };
}
