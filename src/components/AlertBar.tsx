import React from 'react';

type AlertVariant = 'info' | 'success' | 'warning' | 'danger';

interface AlertBarProps {
  message: string;
  variant?: AlertVariant;
  dismissible?: boolean;
  onDismiss?: () => void;
  action?: { label: string; onClick: () => void };
}

const variantConfig: Record<AlertVariant, { bg: string; border: string; text: string; icon: string }> = {
  info:    { bg: 'var(--color-accent-subtle)', border: 'var(--color-accent)', text: 'var(--color-accent-text)', icon: 'ℹ' },
  success: { bg: 'var(--color-success-subtle)', border: 'var(--color-success)', text: 'var(--color-success)', icon: '✓' },
  warning: { bg: 'var(--color-warning-subtle)', border: 'var(--color-warning)', text: 'var(--color-warning)', icon: '⚠' },
  danger:  { bg: 'var(--color-danger-subtle)', border: 'var(--color-danger)', text: 'var(--color-danger)', icon: '!' },
};

export function AlertBar({ message, variant = 'info', dismissible = false, onDismiss, action }: AlertBarProps) {
  const [visible, setVisible] = React.useState(true);
  const config = variantConfig[variant];

  if (!visible) return null;

  return (
    <div
      role="alert"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        padding: 'var(--space-3) var(--space-4)',
        backgroundColor: config.bg,
        borderLeft: `3px solid ${config.border}`,
        borderRadius: 'var(--radius-md)',
        fontSize: 'var(--font-size-sm)',
        color: config.text,
        animation: 'fadeInUp var(--transition-base) both',
      }}
    >
      <span
        style={{
          width: '20px',
          height: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '12px',
          fontWeight: 700,
          borderRadius: '50%',
          backgroundColor: config.border,
          color: 'white',
          flexShrink: 0,
        }}
      >
        {config.icon}
      </span>

      <span style={{ flex: 1 }}>{message}</span>

      {action && (
        <button
          onClick={action.onClick}
          style={{
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-semibold)' as never,
            color: config.text,
            textDecoration: 'underline',
            textUnderlineOffset: '2px',
          }}
        >
          {action.label}
        </button>
      )}

      {dismissible && (
        <button
          onClick={() => {
            setVisible(false);
            onDismiss?.();
          }}
          aria-label="Dismiss alert"
          style={{
            color: config.text,
            opacity: 0.6,
            fontSize: '14px',
            padding: '2px',
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}
