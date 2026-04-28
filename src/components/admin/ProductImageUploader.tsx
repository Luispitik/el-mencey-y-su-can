'use client';

import { useActionState, useEffect } from 'react';
import { uploadProductImage } from '@/app/admin/catalog/actions';

type State = {
  ok: boolean;
  error?: string;
  message?: string;
  url?: string;
};

const initial: State = { ok: false };

type Props = {
  value: string;
  onUploaded: (url: string) => void;
};

export function ProductImageUploader({ value, onUploaded }: Props) {
  const [state, formAction, pending] = useActionState(
    uploadProductImage,
    initial
  );

  useEffect(() => {
    if (state.ok && state.url) {
      onUploaded(state.url);
    }
  }, [state, onUploaded]);

  return (
    <div className="field">
      <label>Imagen del producto</label>
      {value ? (
        <div
          style={{
            marginBottom: '12px',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            padding: '8px',
            background: 'var(--bg-soft, #f6f0e6)',
            wordBreak: 'break-all',
            fontSize: '12px',
          }}
        >
          <img
            src={value}
            alt=""
            style={{
              maxWidth: '180px',
              maxHeight: '120px',
              display: 'block',
              marginBottom: '8px',
              borderRadius: '4px',
            }}
          />
          {value}
        </div>
      ) : null}

      <form action={formAction}>
        <input type="file" name="file" accept="image/*" required />
        <button
          type="submit"
          className="btn-secondary"
          style={{ marginLeft: '8px' }}
          disabled={pending}
        >
          {pending ? 'Subiendo…' : value ? 'Reemplazar' : 'Subir'}
        </button>
      </form>

      {state.error ? (
        <div className="alert alert-error" style={{ marginTop: '8px' }}>
          {state.error}
        </div>
      ) : null}
    </div>
  );
}
