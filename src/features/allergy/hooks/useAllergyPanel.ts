import React from 'react';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '../../auth/hooks/useAuth';
import type { AllergyPanel, AllergyResult } from '../../../lib/database.types';

interface UseAllergyPanelReturn {
  panels: AllergyPanel[];
  latestPanel: AllergyPanel | null;
  results: AllergyResult[];
  loading: boolean;
  error: string | null;
  loadResults: (panelId: string) => Promise<void>;
}

export function useAllergyPanel(): UseAllergyPanelReturn {
  const { user } = useAuth();
  const [panels, setPanels] = React.useState<AllergyPanel[]>([]);
  const [results, setResults] = React.useState<AllergyResult[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!user) return;

    const fetchPanels = async () => {
      const { data, error: queryError } = await supabase
        .from('allergy_panels')
        .select('*')
        .eq('patient_id', user.id)
        .order('collection_date', { ascending: false });

      if (queryError) {
        setError(queryError.message);
      } else {
        const panelData = (data as AllergyPanel[]) || [];
        setPanels(panelData);

        /* Auto-load results for the latest panel */
        if (panelData.length > 0 && panelData[0]) {
          await loadResultsForPanel(panelData[0].id);
        }
      }
      setLoading(false);
    };

    fetchPanels();
  }, [user]);

  const loadResultsForPanel = async (panelId: string) => {
    const { data } = await supabase
      .from('allergy_results')
      .select('*')
      .eq('panel_id', panelId)
      .order('severity', { ascending: false });

    setResults((data as AllergyResult[]) || []);
  };

  const loadResults = async (panelId: string) => {
    await loadResultsForPanel(panelId);
  };

  return {
    panels,
    latestPanel: panels[0] ?? null,
    results,
    loading,
    error,
    loadResults,
  };
}
