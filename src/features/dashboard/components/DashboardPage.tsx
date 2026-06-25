import { useNavigate } from 'react-router-dom';
import { Card } from '../../../components/Card';
import { Badge } from '../../../components/Badge';
import { AlertBar } from '../../../components/AlertBar';
import { Icon } from '../../../components/Icon';
import { LoadingSpinner } from '../../../components/LoadingSpinner';
import { useDashboard } from '../hooks/useDashboard';
import { useAuth } from '../../auth/hooks/useAuth';
import { APPOINTMENT_TYPE_LABELS } from '../../../lib/constants';

export function DashboardPage() {
  const { profile } = useAuth();
  const { nextAppointment, latestHTMA, latestAllergyPanel, actionItems, loading } = useDashboard();
  const navigate = useNavigate();

  if (loading) return <LoadingSpinner size={40} />;

  const greeting = getGreeting();

  return (
    <div style={{ animation: 'fadeInUp var(--transition-slow) both' }}>
      {/* Page Header */}
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1
          style={{
            fontSize: 'var(--font-size-2xl)',
            fontWeight: 'var(--font-weight-bold)' as never,
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.02em',
            marginBottom: 'var(--space-2)',
          }}
        >
          {greeting}, {profile?.full_name?.split(' ')[0] || 'Patient'}
        </h1>
        <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)' }}>
          Here's an overview of your health dashboard
        </p>
      </div>

      {/* Action Items */}
      {actionItems.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
          {actionItems.map((item, i) => (
            <AlertBar key={i} message={item} variant="info" dismissible />
          ))}
        </div>
      )}

      {/* 3-Card Summary Grid — Swiss-style strict layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 'var(--space-5)',
          marginBottom: 'var(--space-8)',
        }}
      >
        {/* Card 1: Next Appointment */}
        <Card hoverable onClick={() => navigate('/portal/booking')}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <div
                style={{
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'var(--font-weight-semibold)' as never,
                  color: 'var(--color-text-tertiary)',
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.06em',
                  marginBottom: 'var(--space-3)',
                }}
              >
                Next Appointment
              </div>
              {nextAppointment ? (
                <>
                  <div
                    style={{
                      fontSize: 'var(--font-size-lg)',
                      fontWeight: 'var(--font-weight-semibold)' as never,
                      color: 'var(--color-text-primary)',
                      marginBottom: 'var(--space-2)',
                    }}
                  >
                    {formatDate(nextAppointment.start_time)}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <Badge variant="info" dot>
                      {APPOINTMENT_TYPE_LABELS[nextAppointment.appointment_type] || nextAppointment.appointment_type}
                    </Badge>
                    <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                      {formatTime(nextAppointment.start_time)}
                    </span>
                  </div>
                </>
              ) : (
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>
                  No upcoming appointments
                </p>
              )}
            </div>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-accent-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="calendar" size={20} color="var(--color-accent)" />
            </div>
          </div>
        </Card>

        {/* Card 2: Latest HTMA */}
        <Card hoverable onClick={() => navigate('/portal/htma')}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <div
                style={{
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'var(--font-weight-semibold)' as never,
                  color: 'var(--color-text-tertiary)',
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.06em',
                  marginBottom: 'var(--space-3)',
                }}
              >
                Latest HTMA
              </div>
              {latestHTMA ? (
                <>
                  <div
                    style={{
                      fontSize: 'var(--font-size-lg)',
                      fontWeight: 'var(--font-weight-semibold)' as never,
                      marginBottom: 'var(--space-2)',
                    }}
                  >
                    {formatDate(latestHTMA.collection_date)}
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    {latestHTMA.oxidation_rate && (
                      <Badge
                        variant={latestHTMA.oxidation_rate === 'fast' ? 'warning' : latestHTMA.oxidation_rate === 'slow' ? 'info' : 'default'}
                        dot
                      >
                        {latestHTMA.oxidation_rate} oxidizer
                      </Badge>
                    )}
                  </div>
                </>
              ) : (
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>
                  No results available
                </p>
              )}
            </div>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-success-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="activity" size={20} color="var(--color-success)" />
            </div>
          </div>
        </Card>

        {/* Card 3: Latest Allergy Panel */}
        <Card hoverable onClick={() => navigate('/portal/allergy')}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <div
                style={{
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'var(--font-weight-semibold)' as never,
                  color: 'var(--color-text-tertiary)',
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.06em',
                  marginBottom: 'var(--space-3)',
                }}
              >
                Allergy Panel
              </div>
              {latestAllergyPanel ? (
                <>
                  <div
                    style={{
                      fontSize: 'var(--font-size-lg)',
                      fontWeight: 'var(--font-weight-semibold)' as never,
                      marginBottom: 'var(--space-2)',
                    }}
                  >
                    {formatDate(latestAllergyPanel.collection_date)}
                  </div>
                  <Badge variant="default" dot>
                    {latestAllergyPanel.test_type} Panel
                  </Badge>
                </>
              ) : (
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-tertiary)' }}>
                  No results available
                </p>
              )}
            </div>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--color-warning-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="shield" size={20} color="var(--color-warning)" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ── Helpers ──────────────────────────────────────── */

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}
