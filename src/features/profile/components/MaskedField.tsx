import React from 'react';
import { Icon } from '../../../components/Icon';

interface MaskedFieldProps {
  label: string;
  value: string | null;
  maskChar?: string;
}

/**
 * MaskedField — Gamma's PHI masking requirement.
 * Sensitive data is hidden by default. User must click "Reveal" to see it.
 * In production, this would require re-authentication.
 */
export function MaskedField({ label, value, maskChar = '•' }: MaskedFieldProps) {
  const [revealed, setRevealed] = React.useState(false);

  if (!value) {
    return (
      <div>
        <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: '2px' }}>
          {label}
        </div>
        <div style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-tertiary)' }}>
          Not provided
        </div>
      </div>
    );
  }

  const maskedValue = value.replace(/./g, maskChar);

  return (
    <div>
      <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: '2px' }}>
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <span
          style={{
            fontSize: 'var(--font-size-base)',
            fontFamily: revealed ? 'inherit' : 'var(--font-mono)',
            color: 'var(--color-text-primary)',
            letterSpacing: revealed ? 'normal' : '0.1em',
          }}
        >
          {revealed ? value : maskedValue}
        </span>
        <button
          onClick={() => setRevealed(!revealed)}
          aria-label={revealed ? 'Hide value' : 'Reveal value'}
          style={{
            padding: '4px',
            borderRadius: 'var(--radius-sm)',
            color: 'var(--color-text-tertiary)',
            transition: 'all var(--transition-fast)',
          }}
        >
          <Icon name={revealed ? 'eye-off' : 'eye'} size={16} />
        </button>
      </div>
    </div>
  );
}
