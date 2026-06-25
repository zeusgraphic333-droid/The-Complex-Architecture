import { useParams } from 'react-router-dom';
import { useHTMA } from '../hooks/useHTMA';
import { CellularChart3D } from './CellularChart3D';
import { RatioCard } from './RatioCard';
import { ToxicMetalAlert } from './ToxicMetalAlert';
import { LoadingSpinner } from '../../../components/LoadingSpinner';
import { Badge } from '../../../components/Badge';
import { Card } from '../../../components/Card';

export function HTMAResultPage() {
  const { id } = useParams<{ id: string }>();
  const { results, latestResult, loading, error } = useHTMA();

  if (loading) return <LoadingSpinner size={40} />;
  if (error) return <p style={{ color: 'var(--color-danger)' }}>Error: {error}</p>;

  const result = id ? results.find((r) => r.id === id) : latestResult;

  if (!result) {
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
          HTMA Results
        </h1>
        <Card padding="lg">
          <div style={{ textAlign: 'center', padding: 'var(--space-10)' }}>
            <div
              style={{
                fontSize: '48px',
                marginBottom: 'var(--space-4)',
                opacity: 0.3,
              }}
            >
              📊
            </div>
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
              Your Hair Tissue Mineral Analysis results will appear here once your practitioner uploads them.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div style={{ animation: 'fadeInUp var(--transition-slow) both' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: 'var(--space-8)',
          flexWrap: 'wrap' as const,
          gap: 'var(--space-4)',
        }}
      >
        <div>
          <h1
            style={{
              fontSize: 'var(--font-size-2xl)',
              fontWeight: 'var(--font-weight-bold)' as never,
              letterSpacing: '-0.02em',
              marginBottom: 'var(--space-2)',
            }}
          >
            HTMA Results
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
            Collected {new Date(result.collection_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            {result.lab_id && ` · Lab ID: ${result.lab_id}`}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
          {result.oxidation_rate && (
            <Badge
              variant={result.oxidation_rate === 'fast' ? 'warning' : result.oxidation_rate === 'slow' ? 'info' : 'default'}
              dot
            >
              {result.oxidation_rate} oxidizer
            </Badge>
          )}
          {results.length > 1 && (
            <Badge variant="default">
              {results.length} tests on file
            </Badge>
          )}
        </div>
      </div>

      {/* Content Sections */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
        {/* Mineral Ratios */}
        <section>
          <RatioCard result={result} />
        </section>

        {/* Cellular 3D Analysis */}
        <section>
          <Card padding="sm">
            <CellularChart3D result={result} />
          </Card>
        </section>

        {/* Toxic Metals */}
        <section>
          <ToxicMetalAlert result={result} />
        </section>

        {/* Practitioner Notes */}
        {result.practitioner_notes && (
          <section>
            <Card header="Practitioner Notes" padding="md">
              <p
                style={{
                  fontSize: 'var(--font-size-base)',
                  color: 'var(--color-text-primary)',
                  lineHeight: 'var(--line-height-relaxed)',
                  whiteSpace: 'pre-wrap' as const,
                }}
              >
                {result.practitioner_notes}
              </p>
            </Card>
          </section>
        )}

        {/* Test History Selector */}
        {results.length > 1 && (
          <section>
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
              Previous Tests
            </h3>
            <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' as const }}>
              {results.map((r) => (
                <a
                  key={r.id}
                  href={`/htma/${r.id}`}
                  style={{
                    padding: 'var(--space-3) var(--space-4)',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${r.id === result.id ? 'var(--color-accent)' : 'var(--color-border)'}`,
                    backgroundColor: r.id === result.id ? 'var(--color-accent-subtle)' : 'var(--color-bg)',
                    fontSize: 'var(--font-size-sm)',
                    fontWeight: 'var(--font-weight-medium)' as never,
                    color: r.id === result.id ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  {new Date(r.collection_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
