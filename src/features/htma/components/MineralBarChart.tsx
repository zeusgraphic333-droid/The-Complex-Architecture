import { HTMA_REFERENCE_RANGES } from '../../../lib/constants';
import type { HTMAResult } from '../../../lib/database.types';

interface MineralBarChartProps {
  result: HTMAResult;
}

const NUTRITIONAL_MINERALS = [
  'calcium', 'magnesium', 'sodium', 'potassium', 'phosphorus',
  'zinc', 'copper', 'iron', 'manganese', 'chromium', 'selenium',
] as const;

export function MineralBarChart({ result }: MineralBarChartProps) {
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
        Nutritional Elements
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {NUTRITIONAL_MINERALS.map((mineral, index) => {
          const value = result[mineral as keyof HTMAResult] as number | null;
          const range = HTMA_REFERENCE_RANGES[mineral];
          if (!range || value === null || value === undefined) return null;

          const percentage = Math.min((value / range.high) * 100, 150);
          const isLow = value < range.low;
          const isHigh = value > range.high;
          const status = isLow ? 'low' : isHigh ? 'high' : 'normal';

          const barColor = status === 'low'
            ? 'var(--color-warning)'
            : status === 'high'
              ? 'var(--color-danger)'
              : 'var(--color-accent)';

          return (
            <div
              key={mineral}
              style={{
                animation: `fadeInUp var(--transition-slow) ${index * 40}ms both`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: 'var(--space-1)',
                }}
              >
                <span
                  style={{
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 'var(--font-weight-medium)' as never,
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {range.label}
                </span>
                <span
                  style={{
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 'var(--font-weight-semibold)' as never,
                    color: barColor,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {value.toFixed(2)} mg%
                </span>
              </div>

              {/* Bar Track */}
              <div
                style={{
                  height: '8px',
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-full)',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                {/* Reference Range Indicator */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${(range.low / range.high) * 100}%`,
                    right: '0%',
                    top: 0,
                    bottom: 0,
                    backgroundColor: 'var(--color-border-subtle)',
                    borderRadius: 'var(--radius-full)',
                  }}
                />

                {/* Value Bar */}
                <div
                  style={{
                    height: '100%',
                    width: `${Math.min(percentage, 100)}%`,
                    backgroundColor: barColor,
                    borderRadius: 'var(--radius-full)',
                    transition: 'width 600ms cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: '2px',
                  fontSize: 'var(--font-size-xs)',
                  color: 'var(--color-text-tertiary)',
                }}
              >
                <span>{range.low}</span>
                <span>Ref: {range.low}–{range.high}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
