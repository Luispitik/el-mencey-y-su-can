'use client';

import { useActionState } from 'react';
import {
  uploadGalleryImage,
  type ActionState,
} from '@/app/admin/actions';

const initial: ActionState = { ok: false };

const slots = [
  { value: 'hero', label: 'Hero · cabecera' },
  { value: 'taller', label: 'Taller · La Gallega' },
  { value: 'casos', label: 'Casos · perros con dispositivos' },
  { value: 'general', label: 'General · sin slot fijo' },
];

export function ImageUploader() {
  const [state, formAction, pending] = useActionState(
    uploadGalleryImage,
    initial
  );

  return (
    <div className="upload-dropzone">
      {state.error ? (
        <div className="alert alert-error" style={{ textAlign: 'left' }}>
          {state.error}
        </div>
      ) : null}
      {state.message ? (
        <div className="alert alert-success" style={{ textAlign: 'left' }}>
          {state.message}
        </div>
      ) : null}
      <form action={formAction}>
        <div className="form-row split" style={{ textAlign: 'left' }}>
          <div className="field">
            <label htmlFor="slot">Sección</label>
            <select
              id="slot"
              name="slot"
              defaultValue="general"
              style={{
                width: '100%',
                padding: '13px 16px',
                fontSize: '15px',
                border: '1px solid var(--line)',
                borderRadius: '12px',
                background: 'var(--bg)',
                color: 'var(--text)',
                fontFamily: 'inherit',
              }}
            >
              {slots.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="alt">Texto alternativo</label>
            <input
              id="alt"
              name="alt"
              type="text"
              placeholder="Describe la imagen"
            />
          </div>
        </div>

        <div className="form-row" style={{ textAlign: 'left' }}>
          <div className="field">
            <label htmlFor="file">Archivo (jpg, png, webp · máx 8MB)</label>
            <input
              id="file"
              name="file"
              type="file"
              accept="image/*"
              required
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '14px',
                border: '1px dashed var(--line)',
                borderRadius: '12px',
                background: 'var(--bg)',
                fontFamily: 'inherit',
              }}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary" disabled={pending}>
          {pending ? 'Subiendo…' : 'Subir imagen'}
        </button>
      </form>
    </div>
  );
}
