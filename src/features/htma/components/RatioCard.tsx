import { Card } from '../../../components/Card';
import { HTMA_IDEAL_RATIOS } from '../../../lib/constants';
import type { HTMAResult } from '../../../lib/database.types';

interface RatioCardProps {
  result: HTMAResult;
}

export function RatioCard({ result }: RatioCardProps) {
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
        Mineral Ratios
      </h3>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'var(--space-4)',
        }}
      >
        {Object.entries(HTMA_IDEAL_RATIOS).map(([key, info]) => {
          const value = result[key as keyof HTMAResult] as number | null;
          const deviation = value !== null ? Math.abs(value - info.ideal) / info.ideal : null;
          const status = deviation === null
            ? 'unknown'
            : deviation < 0.2 ? 'optimal'
            : deviation < 0.5 ? 'suboptimal'
            : 'imbalanced';

          const statusColor = status === 'optimal'
            ? 'var(--color-success)'
            : status === 'suboptimal'
              ? 'var(--color-warning)'
              : status === 'imbalanced'
                ? 'var(--color-danger)'
                : 'var(--color-text-tertiary)';

          return (
            <Card key={key} padding="sm">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div
                    style={{
                      fontSize: 'var(--font-size-xs)',
                      fontWeight: 'var(--font-weight-medium)' as never,
                      color: 'var(--color-text-tertiary)',
                      marginBottom: 'var(--space-1)',
                    }}
                  >
                    {info.label}
                  </div>
                  <div
                    style={{
                      fontSize: 'var(--font-size-xl)',
                      fontWeight: 'var(--font-weight-bold)' as never,
                      color: 'var(--color-text-primary)',
                      fontFamily: 'var(--font-mono)',
                      lineHeight: 1,
                    }}
                  >
                    {value !== null ? value.toFixed(1) : '—'}
                  </div>
                </div>
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: statusColor,
                    marginTop: '4px',
                  }}
                />
              </div>

              <div
                style={{
                  marginTop: 'var(--space-2)',
                  fontSize: 'var(--font-size-xs)',
                  color: 'var(--color-text-tertiary)',
                  lineHeight: 'var(--line-height-relaxed)',
                }}
              >
                Ideal: {info.ideal} · {info.description}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
