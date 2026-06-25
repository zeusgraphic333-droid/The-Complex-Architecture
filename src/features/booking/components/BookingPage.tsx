import React from 'react';
import { useBooking } from '../hooks/useBooking';
import { Card } from '../../../components/Card';
import { Button } from '../../../components/Button';
import { Badge } from '../../../components/Badge';
import { AlertBar } from '../../../components/AlertBar';
import { Modal } from '../../../components/Modal';
import { Icon } from '../../../components/Icon';
import { LoadingSpinner } from '../../../components/LoadingSpinner';
import { APPOINTMENT_TYPE_LABELS } from '../../../lib/constants';

export function BookingPage() {
  const {
    availableSlots,
    myBookings,
    loading,
    error,
    bookSlot,
    cancelBooking,
    selectedDate,
    setSelectedDate,
  } = useBooking();

  const [confirmSlotId, setConfirmSlotId] = React.useState<string | null>(null);
  const [bookingLoading, setBookingLoading] = React.useState(false);
  const [bookingError, setBookingError] = React.useState<string | null>(null);

  const confirmSlot = availableSlots.find((s) => s.id === confirmSlotId);

  const handleBook = async () => {
    if (!confirmSlotId) return;
    setBookingLoading(true);
    setBookingError(null);

    const { error: bookError } = await bookSlot(confirmSlotId);
    if (bookError) {
      setBookingError(bookError);
    } else {
      setConfirmSlotId(null);
    }
    setBookingLoading(false);
  };

  const handleCancel = async (slotId: string) => {
    await cancelBooking(slotId);
  };

  if (loading) return <LoadingSpinner size={40} />;

  /* Generate week days for the date picker */
  const weekDays = getWeekDays(selectedDate);

  return (
    <div style={{ animation: 'fadeInUp var(--transition-slow) both' }}>
      <h1
        style={{
          fontSize: 'var(--font-size-2xl)',
          fontWeight: 'var(--font-weight-bold)' as never,
          letterSpacing: '-0.02em',
          marginBottom: 'var(--space-2)',
        }}
      >
        Appointments
      </h1>
      <p
        style={{
          fontSize: 'var(--font-size-base)',
          color: 'var(--color-text-secondary)',
          marginBottom: 'var(--space-8)',
        }}
      >
        Book a consultation or view your upcoming appointments
      </p>

      {error && (
        <div style={{ marginBottom: 'var(--space-4)' }}>
          <AlertBar message={error} variant="danger" />
        </div>
      )}

      {/* My Upcoming Bookings */}
      {myBookings.filter((b) => b.status === 'booked' && new Date(b.start_time) > new Date()).length > 0 && (
        <section style={{ marginBottom: 'var(--space-8)' }}>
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
            Your Upcoming Appointments
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {myBookings
              .filter((b) => b.status === 'booked' && new Date(b.start_time) > new Date())
              .map((booking) => (
                <Card key={booking.id} padding="md">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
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
                      <div>
                        <div style={{ fontWeight: 'var(--font-weight-medium)' as never, marginBottom: '2px' }}>
                          {APPOINTMENT_TYPE_LABELS[booking.appointment_type] || booking.appointment_type}
                        </div>
                        <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                          {new Date(booking.start_time).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                          {' · '}
                          {new Date(booking.start_time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => handleCancel(booking.id)}>
                      Cancel
                    </Button>
                  </div>
                </Card>
              ))}
          </div>
        </section>
      )}

      {/* Date Picker */}
      <section style={{ marginBottom: 'var(--space-6)' }}>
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
          Select a Date
        </h3>
        <div style={{ display: 'flex', gap: 'var(--space-2)', overflowX: 'auto' as const, paddingBottom: 'var(--space-2)' }}>
          {weekDays.map((day) => {
            const isSelected = isSameDay(day, selectedDate);
            const isToday = isSameDay(day, new Date());

            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  padding: 'var(--space-3) var(--space-4)',
                  borderRadius: 'var(--radius-lg)',
                  border: `1px solid ${isSelected ? 'var(--color-accent)' : 'var(--color-border)'}`,
                  backgroundColor: isSelected ? 'var(--color-accent)' : 'var(--color-bg)',
                  color: isSelected ? 'white' : 'var(--color-text-primary)',
                  minWidth: '64px',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <span style={{ fontSize: 'var(--font-size-xs)', opacity: 0.7, textTransform: 'uppercase' as const }}>
                  {day.toLocaleDateString('en-US', { weekday: 'short' })}
                </span>
                <span style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)' as never }}>
                  {day.getDate()}
                </span>
                {isToday && !isSelected && (
                  <div
                    style={{
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-accent)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Available Slots */}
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
          Available Slots — {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
        </h3>

        {availableSlots.length === 0 ? (
          <Card padding="lg">
            <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--color-text-tertiary)' }}>
              No available slots for this date. Try another day.
            </div>
          </Card>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: 'var(--space-3)',
            }}
          >
            {availableSlots.map((slot) => (
              <Card key={slot.id} hoverable padding="sm" onClick={() => setConfirmSlotId(slot.id)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                  <Icon name="clock" size={16} color="var(--color-text-tertiary)" />
                  <div>
                    <div style={{ fontWeight: 'var(--font-weight-medium)' as never, fontSize: 'var(--font-size-base)' }}>
                      {new Date(slot.start_time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                      {' – '}
                      {new Date(slot.end_time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                    </div>
                    <Badge variant="default" style={{ marginTop: '4px' }}>
                      {APPOINTMENT_TYPE_LABELS[slot.appointment_type] || slot.appointment_type}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Booking Confirmation Modal */}
      <Modal
        isOpen={Boolean(confirmSlotId)}
        onClose={() => {
          setConfirmSlotId(null);
          setBookingError(null);
        }}
        title="Confirm Booking"
      >
        {confirmSlot && (
          <div>
            {bookingError && (
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <AlertBar message={bookingError} variant="danger" />
              </div>
            )}

            <div style={{ marginBottom: 'var(--space-6)' }}>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-1)' }}>
                Appointment Type
              </div>
              <div style={{ fontWeight: 'var(--font-weight-medium)' as never }}>
                {APPOINTMENT_TYPE_LABELS[confirmSlot.appointment_type] || confirmSlot.appointment_type}
              </div>
            </div>

            <div style={{ marginBottom: 'var(--space-6)' }}>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-1)' }}>
                Date & Time
              </div>
              <div style={{ fontWeight: 'var(--font-weight-medium)' as never }}>
                {new Date(confirmSlot.start_time).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                <br />
                {new Date(confirmSlot.start_time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                {' – '}
                {new Date(confirmSlot.end_time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
              <Button variant="secondary" onClick={() => setConfirmSlotId(null)}>
                Cancel
              </Button>
              <Button onClick={handleBook} loading={bookingLoading}>
                Confirm Booking
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

/* ── Helpers ──────────────────────────────────────── */

function getWeekDays(centerDate: Date): Date[] {
  const days: Date[] = [];
  const start = new Date(centerDate);
  start.setDate(start.getDate() - 3);

  for (let i = 0; i < 14; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    days.push(d);
  }
  return days;
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}
