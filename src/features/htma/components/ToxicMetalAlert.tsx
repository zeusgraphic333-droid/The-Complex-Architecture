import { AlertBar } from '../../../components/AlertBar';
import { TOXIC_METAL_LIMITS } from '../../../lib/constants';
import type { HTMAResult } from '../../../lib/database.types';

interface ToxicMetalAlertProps {
  result: HTMAResult;
}

export function ToxicMetalAlert({ result }: ToxicMetalAlertProps) {
  const elevatedMetals = Object.entries(TOXIC_METAL_LIMITS)
    .filter(([key]) => {
      const value = result[key as keyof HTMAResult] as number | null;
      return value !== null && value !== undefined;
    })
    .map(([key, info]) => {
      const value = result[key as keyof HTMAResult] as number;
      return {
        key,
        label: info.label,
        value,
        limit: info.limit,
        elevated: value > info.limit,
        severity: value > info.limit * 2 ? 'danger' as const : value > info.limit ? 'warning' as const : 'success' as const,
      };
    });

  const hasElevated = elevatedMetals.some((m) => m.elevated);

  return (
    <div>
      <h3
        style={{
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-semibold)' as never,
          color: 'var(--color-text-secondary)',
          textTransform: 'uppercase' as const,
          letterSpacing: '0.06em',
          marginBottom: 'var(--space-5)',
        }}
      >
        Toxic Metals
      </h3>

      {hasElevated && (
        <div style={{ marginBottom: 'var(--space-4)' }}>
          <AlertBar
            message="Elevated toxic metal levels detected. Please discuss with your practitioner."
            variant="warning"
          />
        </div>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: 'var(--space-3)',
        }}
      >
        {elevatedMetals.map((metal) => (
          <div
            key={metal.key}
            style={{
              padding: 'var(--space-4)',
              backgroundColor: metal.elevated
                ? metal.severity === 'danger'
                  ? 'var(--color-danger-subtle)'
                  : 'var(--color-warning-subtle)'
                : 'var(--color-surface)',
              borderRadius: 'var(--radius-md)',
              border: `1px solid ${metal.elevated ? (metal.severity === 'danger' ? 'var(--color-danger)' : 'var(--color-warning)') : 'var(--color-border)'}`,
              borderLeftWidth: '3px',
              transition: 'all var(--transition-base)',
            }}
          >
            <div
              style={{
                fontSize: 'var(--font-size-xs)',
                fontWeight: 'var(--font-weight-medium)' as never,
                color: 'var(--color-text-secondary)',
                marginBottom: 'var(--space-1)',
              }}
            >
              {metal.label}
            </div>
            <div
              style={{
                fontSize: 'var(--font-size-md)',
                fontWeight: 'var(--font-weight-bold)' as never,
                fontFamily: 'var(--font-mono)',
                color: metal.elevated
                  ? metal.severity === 'danger' ? 'var(--color-danger)' : 'var(--color-warning)'
                  : 'var(--color-text-primary)',
              }}
            >
              {metal.value.toFixed(3)}
            </div>
            <div
              style={{
                fontSize: 'var(--font-size-xs)',
                color: 'var(--color-text-tertiary)',
                marginTop: '2px',
              }}
            >
              Limit: {metal.limit}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
