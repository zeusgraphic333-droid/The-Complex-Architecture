import React from 'react';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '../../auth/hooks/useAuth';
import type { HTMAResult, BookingSlot, AllergyPanel } from '../../../lib/database.types';

interface DashboardData {
  nextAppointment: BookingSlot | null;
  latestHTMA: HTMAResult | null;
  latestAllergyPanel: AllergyPanel | null;
  actionItems: string[];
  loading: boolean;
}

export function useDashboard(): DashboardData {
  const { user } = useAuth();
  const [data, setData] = React.useState<DashboardData>({
    nextAppointment: null,
    latestHTMA: null,
    latestAllergyPanel: null,
    actionItems: [],
    loading: true,
  });

  React.useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const [appointmentRes, htmaRes, allergyRes] = await Promise.all([
        supabase
          .from('booking_slots')
          .select('*')
          .eq('patient_id', user.id)
          .eq('status', 'booked')
          .gte('start_time', new Date().toISOString())
          .order('start_time', { ascending: true })
          .limit(1)
          .maybeSingle(),

        supabase
          .from('htma_results')
          .select('*')
          .eq('patient_id', user.id)
          .order('collection_date', { ascending: false })
          .limit(1)
          .maybeSingle(),

        supabase
          .from('allergy_panels')
          .select('*')
          .eq('patient_id', user.id)
          .order('collection_date', { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]);

      const actions: string[] = [];
      if (!appointmentRes.data) actions.push('Schedule your next appointment');
      if (!htmaRes.data) actions.push('No HTMA results yet — contact your practitioner');
      if (!allergyRes.data) actions.push('No allergy panel results yet');

      setData({
        nextAppointment: appointmentRes.data as BookingSlot | null,
        latestHTMA: htmaRes.data as HTMAResult | null,
        latestAllergyPanel: allergyRes.data as AllergyPanel | null,
        actionItems: actions,
        loading: false,
      });
    };

    fetchData();
  }, [user]);

  return data;
}
