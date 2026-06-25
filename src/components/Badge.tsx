import React from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
  style?: React.CSSProperties;
}

const variantColors: Record<BadgeVariant, { bg: string; text: string; dot: string }> = {
  default: { bg: 'var(--color-surface)', text: 'var(--color-text-secondary)', dot: 'var(--color-text-tertiary)' },
  success: { bg: 'var(--color-success-subtle)', text: 'var(--color-success)', dot: 'var(--color-success)' },
  warning: { bg: 'var(--color-warning-subtle)', text: 'var(--color-warning)', dot: 'var(--color-warning)' },
  danger:  { bg: 'var(--color-danger-subtle)', text: 'var(--color-danger)', dot: 'var(--color-danger)' },
  info:    { bg: 'var(--color-accent-subtle)', text: 'var(--color-accent-text)', dot: 'var(--color-accent)' },
};

export function Badge({ children, variant = 'default', dot = false, style }: BadgeProps) {
  const colors = variantColors[variant];

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '3px 10px',
        fontSize: 'var(--font-size-xs)',
        fontWeight: 'var(--font-weight-medium)' as never,
        lineHeight: 1.4,
        borderRadius: 'var(--radius-full)',
        backgroundColor: colors.bg,
        color: colors.text,
        ...style,
      }}
    >
      {dot && (
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: colors.dot,
            flexShrink: 0,
          }}
        />
      )}
      {children}
    </span>
  );
}
