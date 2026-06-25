import React from 'react';
import { useAllergyPanel } from '../hooks/useAllergyPanel';
import { Card } from '../../../components/Card';
import { Badge } from '../../../components/Badge';
import { LoadingSpinner } from '../../../components/LoadingSpinner';
import { ALLERGY_SEVERITY_MAP } from '../../../lib/constants';

export function AllergyPanelPage() {
  const { panels, latestPanel, results, loading, error, loadResults } = useAllergyPanel();
  const [activePanel, setActivePanel] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (latestPanel) setActivePanel(latestPanel.id);
  }, [latestPanel]);

  if (loading) return <LoadingSpinner size={40} />;
  if (error) return <p style={{ color: 'var(--color-danger)' }}>Error: {error}</p>;

  if (!latestPanel) {
    return (
      <div style={{ animation: 'fadeInUp var(--transition-slow) both' }}>
        <h1
          style={{
            fontSize: 'var(--font-size-2xl)',
            fontWeight: 'var(--font-weight-bold)' as never,
            letterSpacing: '-0.02em',
            marginBottom: 'var(--space-4)',
          }}
        >
          Allergy Panel
        </h1>
        <Card padding="lg">
          <div style={{ textAlign: 'center', padding: 'var(--space-10)' }}>
            <div style={{ fontSize: '48px', marginBottom: 'var(--space-4)', opacity: 0.3 }}>🛡️</div>
            <h3
              style={{
                fontSize: 'var(--font-size-lg)',
                fontWeight: 'var(--font-weight-semibold)' as never,
                marginBottom: 'var(--space-2)',
              }}
            >
              No Results Yet
            </h3>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '360px', margin: '0 auto' }}>
              Your food allergy panel results will appear here once available.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  /* Group results by category */
  const grouped = results.reduce<Record<string, typeof results>>((acc, r) => {
    const cat = r.allergen_category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat]!.push(r);
    return acc;
  }, {});

  return (
    <div style={{ animation: 'fadeInUp var(--transition-slow) both' }}>
      {/* Header */}
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1
          style={{
            fontSize: 'var(--font-size-2xl)',
            fontWeight: 'var(--font-weight-bold)' as never,
            letterSpacing: '-0.02em',
            marginBottom: 'var(--space-2)',
          }}
        >
          Allergy Panel
        </h1>
        <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center', flexWrap: 'wrap' as const }}>
          <Badge variant="info" dot>{latestPanel.test_type} Test</Badge>
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Collected {new Date(latestPanel.collection_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
          {latestPanel.methodology && (
            <Badge variant="default">{latestPanel.methodology}</Badge>
          )}
        </div>
      </div>

      {/* Panel Selector */}
      {panels.length > 1 && (
        <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)', flexWrap: 'wrap' as const }}>
          {panels.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setActivePanel(p.id);
                loadResults(p.id);
              }}
              style={{
                padding: 'var(--space-2) var(--space-4)',
                borderRadius: 'var(--radius-md)',
                border: `1px solid ${activePanel === p.id ? 'var(--color-accent)' : 'var(--color-border)'}`,
                backgroundColor: activePanel === p.id ? 'var(--color-accent-subtle)' : 'var(--color-bg)',
                color: activePanel === p.id ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-medium)' as never,
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              {p.test_type} · {new Date(p.collection_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
            </button>
          ))}
        </div>
      )}

      {/* Results Grid by Category */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        {Object.entries(grouped).map(([category, items]) => (
          <section key={category}>
            <h3
              style={{
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-semibold)' as never,
                color: 'var(--color-text-secondary)',
                textTransform: 'uppercase' as const,
                letterSpacing: '0.06em',
                marginBottom: 'var(--space-4)',
              }}
            >
              {category}
            </h3>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: 'var(--space-3)',
              }}
            >
              {items.map((item, index) => {
                const severityInfo = ALLERGY_SEVERITY_MAP[item.severity] || ALLERGY_SEVERITY_MAP['0']!;
                const isPositive = parseInt(item.severity) >= 2;

                return (
                  <div
                    key={item.id}
                    style={{
                      padding: 'var(--space-4)',
                      backgroundColor: isPositive ? 'var(--color-warning-subtle)' : 'var(--color-bg)',
                      border: `1px solid ${isPositive ? 'var(--color-warning)' : 'var(--color-border)'}`,
                      borderRadius: 'var(--radius-md)',
                      transition: 'all var(--transition-base)',
                      animation: `fadeInUp var(--transition-slow) ${index * 30}ms both`,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: 'var(--space-2)',
                      }}
                    >
                      <span
                        style={{
                          fontSize: 'var(--font-size-sm)',
                          fontWeight: 'var(--font-weight-medium)' as never,
                          color: 'var(--color-text-primary)',
                        }}
                      >
                        {item.allergen_name}
                      </span>
                      <div
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          backgroundColor: severityInfo.color,
                          flexShrink: 0,
                          marginTop: '4px',
                        }}
                      />
                    </div>

                    <div
                      style={{
                        fontSize: 'var(--font-size-lg)',
                        fontWeight: 'var(--font-weight-bold)' as never,
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--color-text-primary)',
                        marginBottom: 'var(--space-1)',
                      }}
                    >
                      {item.value.toFixed(2)}
                      <span
                        style={{
                          fontSize: 'var(--font-size-xs)',
                          fontWeight: 'var(--font-weight-regular)' as never,
                          color: 'var(--color-text-tertiary)',
                          marginLeft: '4px',
                        }}
                      >
                        {item.unit}
                      </span>
                    </div>

                    <div style={{ fontSize: 'var(--font-size-xs)', color: severityInfo.color, fontWeight: 'var(--font-weight-medium)' as never }}>
                      Class {item.severity} — {severityInfo.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
