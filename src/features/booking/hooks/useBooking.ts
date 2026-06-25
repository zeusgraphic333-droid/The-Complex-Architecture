import React from 'react';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '../../auth/hooks/useAuth';
import type { BookingSlot } from '../../../lib/database.types';

interface UseBookingReturn {
  availableSlots: BookingSlot[];
  myBookings: BookingSlot[];
  loading: boolean;
  error: string | null;
  bookSlot: (slotId: string) => Promise<{ error: string | null }>;
  cancelBooking: (slotId: string) => Promise<{ error: string | null }>;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
}

export function useBooking(): UseBookingReturn {
  const { user } = useAuth();
  const [availableSlots, setAvailableSlots] = React.useState<BookingSlot[]>([]);
  const [myBookings, setMyBookings] = React.useState<BookingSlot[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [selectedDate, setSelectedDate] = React.useState(new Date());

  const fetchSlots = React.useCallback(async () => {
    if (!user) return;

    const startOfDay = new Date(selectedDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(selectedDate);
    endOfDay.setHours(23, 59, 59, 999);

    const [availableRes, bookingsRes] = await Promise.all([
      supabase
        .from('booking_slots')
        .select('*')
        .eq('status', 'available')
        .gte('start_time', startOfDay.toISOString())
        .lte('start_time', endOfDay.toISOString())
        .order('start_time', { ascending: true }),

      supabase
        .from('booking_slots')
        .select('*')
        .eq('patient_id', user.id)
        .in('status', ['booked', 'completed'])
        .order('start_time', { ascending: false }),
    ]);

    if (availableRes.error) setError(availableRes.error.message);
    else setAvailableSlots((availableRes.data as BookingSlot[]) || []);

    if (bookingsRes.error) setError(bookingsRes.error.message);
    else setMyBookings((bookingsRes.data as BookingSlot[]) || []);

    setLoading(false);
  }, [user, selectedDate]);

  React.useEffect(() => {
    fetchSlots();
  }, [fetchSlots]);

  const bookSlot = async (slotId: string) => {
    if (!user) return { error: 'Not authenticated' };

    const { error: updateError } = await supabase
      .from('booking_slots')
      .update({ patient_id: user.id, status: 'booked' } as never)
      .eq('id', slotId)
      .eq('status', 'available');

    if (updateError) return { error: updateError.message };

    await fetchSlots();
    return { error: null };
  };

  const cancelBooking = async (slotId: string) => {
    const { error: updateError } = await supabase
      .from('booking_slots')
      .update({ patient_id: null, status: 'available' } as never)
      .eq('id', slotId);

    if (updateError) return { error: updateError.message };

    await fetchSlots();
    return { error: null };
  };

  return {
    availableSlots,
    myBookings,
    loading,
    error,
    bookSlot,
    cancelBooking,
    selectedDate,
    setSelectedDate,
  };
}
