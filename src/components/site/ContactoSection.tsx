'use client';

import { useActionState, useEffect, useRef } from 'react';
import {
  sendContactEmail,
  type ContactState,
} from '@/app/contact-actions';
import { siteConfig, whatsappLink } from '@/lib/site-config';

const initial: ContactState = { ok: false };

export function ContactoSection() {
  const [state, formAction, pending] = useActionState(sendContactEmail, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok && formRef.current) {
      formRef.current.reset();
    }
  }, [state.ok]);

  return (
    <section id="contacto" className="section contacto">
      <div className="container-x">
        <div className="section-header reveal">
          <span className="chapter">Contacto</span>
          <h2 className="h2">
            Cuéntanos qué le pasa a tu compañero. Te respondemos <em>hoy</em>.
          </h2>
          <p className="section-lead">
            Sin formularios complicados ni respuestas automáticas. Una persona
            del taller leerá tu mensaje y te contactará para entender el caso
            antes de hablar de presupuesto.
          </p>
        </div>

        <div className="contacto-grid">
          <div className="contacto-info reveal">
            <div className="info-item">
              <div className="info-label">Taller — visita con cita</div>
              <p className="info-value">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.locality}
              </p>
            </div>
            <div className="info-item">
              <div className="info-label">WhatsApp directo</div>
              <p className="info-value">
                <a
                  href={whatsappLink(siteConfig.whatsappPrefilled)}
                  target="_blank"
                  rel="noopener"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </p>
            </div>
            <div className="info-item">
              <div className="info-label">Correo</div>
              <p className="info-value">
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </p>
            </div>
            <div className="info-item">
              <div className="info-label">Horario taller</div>
              <p className="info-value">
                {siteConfig.hours.days}
                <br />
                {siteConfig.hours.morning} · {siteConfig.hours.afternoon}
              </p>
            </div>
          </div>

          <form
            ref={formRef}
            action={formAction}
            className="contacto-form reveal delay-1"
            noValidate
          >
            {/* Honeypot: invisible para humanos, visible para bots. Si viene relleno, descartamos en el server. */}
            <div
              aria-hidden="true"
              style={{ position: 'absolute', left: '-10000px', width: '1px', height: '1px', overflow: 'hidden' }}
            >
              <label htmlFor="website">No rellenar</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </div>
            <div className="form-row split">
              <div className="field">
                <label htmlFor="nombre">Nombre</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  placeholder="Tu nombre"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="telefono">Teléfono</label>
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  placeholder="+34 ___ ___ ___"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="tu@email.com"
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="mensaje">¿Qué le pasa a tu compañero?</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  placeholder="Edad, raza, qué le ha diagnosticado el veterinario, qué necesidad tienes..."
                  required
                />
              </div>
            </div>
            {state.error ? (
              <p
                role="alert"
                style={{
                  color: 'var(--accent-deep)',
                  fontSize: '13px',
                  marginBottom: '12px',
                }}
              >
                {state.error}
              </p>
            ) : null}
            {state.ok && state.message ? (
              <p
                role="status"
                style={{
                  color: 'var(--accent)',
                  fontSize: '14px',
                  marginBottom: '12px',
                  fontWeight: 500,
                }}
              >
                {state.message}
              </p>
            ) : null}
            <button
              type="submit"
              className="btn-primary form-submit"
              disabled={pending}
            >
              {pending ? 'Enviando…' : 'Enviar consulta al taller'}
            </button>
            <p className="form-note">
              Al enviar aceptas que te respondamos por WhatsApp, email o
              teléfono. No usamos tus datos para nada más.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
