import React from 'react';
import { useProfile } from '../hooks/useProfile';
import { MaskedField } from './MaskedField';
import { Card } from '../../../components/Card';
import { Input } from '../../../components/Input';
import { Button } from '../../../components/Button';
import { AlertBar } from '../../../components/AlertBar';
import { Badge } from '../../../components/Badge';
import { LoadingSpinner } from '../../../components/LoadingSpinner';

export function ProfilePage() {
  const { profile, loading, error, updateProfile } = useProfile();
  const [editing, setEditing] = React.useState(false);
  const [formData, setFormData] = React.useState({
    full_name: '',
    phone: '',
  });
  const [saveLoading, setSaveLoading] = React.useState(false);
  const [saveSuccess, setSaveSuccess] = React.useState(false);

  React.useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        phone: profile.phone || '',
      });
    }
  }, [profile]);

  const handleSave = async () => {
    setSaveLoading(true);
    setSaveSuccess(false);

    const { error: saveError } = await updateProfile(formData);
    if (!saveError) {
      setSaveSuccess(true);
      setEditing(false);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
    setSaveLoading(false);
  };

  if (!profile) return <LoadingSpinner size={40} />;

  return (
    <div style={{ animation: 'fadeInUp var(--transition-slow) both' }}>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1
          style={{
            fontSize: 'var(--font-size-2xl)',
            fontWeight: 'var(--font-weight-bold)' as never,
            letterSpacing: '-0.02em',
            marginBottom: 'var(--space-2)',
          }}
        >
          Profile
        </h1>
        <p style={{ fontSize: 'var(--font-size-base)', color: 'var(--color-text-secondary)' }}>
          Manage your account information
        </p>
      </div>

      {saveSuccess && (
        <div style={{ marginBottom: 'var(--space-4)' }}>
          <AlertBar message="Profile updated successfully" variant="success" dismissible />
        </div>
      )}

      {error && (
        <div style={{ marginBottom: 'var(--space-4)' }}>
          <AlertBar message={error} variant="danger" />
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        {/* Account Info */}
        <Card padding="lg">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
            <h2
              style={{
                fontSize: 'var(--font-size-md)',
                fontWeight: 'var(--font-weight-semibold)' as never,
              }}
            >
              Account Information
            </h2>
            <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
              <Badge
                variant={profile.role === 'patient' ? 'info' : profile.role === 'practitioner' ? 'success' : 'warning'}
                dot
              >
                {profile.role}
              </Badge>
              {!editing && (
                <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>
                  Edit
                </Button>
              )}
            </div>
          </div>

          {editing ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
              <Input
                label="Full Name"
                value={formData.full_name}
                onChange={(e) => setFormData((f) => ({ ...f, full_name: e.target.value }))}
              />
              <Input
                label="Phone Number"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData((f) => ({ ...f, phone: e.target.value }))}
              />
              <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
                <Button variant="secondary" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave} loading={saveLoading || loading}>
                  Save Changes
                </Button>
              </div>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 'var(--space-6)',
              }}
            >
              <div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: '2px' }}>
                  Full Name
                </div>
                <div style={{ fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)' as never }}>
                  {profile.full_name}
                </div>
              </div>

              <div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: '2px' }}>
                  Phone
                </div>
                <div style={{ fontSize: 'var(--font-size-base)' }}>
                  {profile.phone || 'Not provided'}
                </div>
              </div>

              <div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)', marginBottom: '2px' }}>
                  Member Since
                </div>
                <div style={{ fontSize: 'var(--font-size-base)' }}>
                  {new Date(profile.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Sensitive Information — PHI Masking */}
        <Card header="Protected Health Information" padding="lg">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 'var(--space-6)',
            }}
          >
            <MaskedField
              label="Date of Birth"
              value={profile.date_of_birth}
            />
          </div>

          <div style={{ marginTop: 'var(--space-4)' }}>
            <AlertBar
              message="Protected health information is masked by default for your security."
              variant="info"
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
