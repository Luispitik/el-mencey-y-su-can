'use client';

import type { ReactNode } from 'react';

type Props = {
  action: (formData: FormData) => void | Promise<void>;
  message: string;
  hiddenId?: string;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
};

export function ConfirmForm({
  action,
  message,
  hiddenId,
  className,
  style,
  children,
}: Props) {
  return (
    <form
      action={action}
      className={className}
      style={style}
      onSubmit={(event) => {
        if (!confirm(message)) {
          event.preventDefault();
        }
      }}
    >
      {hiddenId ? <input type="hidden" name="id" value={hiddenId} /> : null}
      {children}
    </form>
  );
}
