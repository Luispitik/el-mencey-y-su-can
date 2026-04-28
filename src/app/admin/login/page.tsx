'use client';

import { useActionState } from 'react';
import { signIn, type ActionState } from '@/app/admin/actions';

const initial: ActionState = { ok: false };

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(signIn, initial);

  return (
    <div className="login-shell">
      <div className="login-card">
        <h1>Panel admin</h1>
        <p>
          Inicia sesión con el email y la contraseña que te configuramos en
          Supabase. Solo Juan Antonio tiene acceso.
        </p>
        {state.error ? (
          <div className="alert alert-error" role="alert">
            {state.error}
          </div>
        ) : null}
        <form action={formAction}>
          <div className="form-row">
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
              />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
              />
            </div>
          </div>
          <button
            type="submit"
            className="btn-primary form-submit"
            disabled={pending}
          >
            {pending ? 'Entrando…' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
}
