import React from 'react';
import { supabase } from '../../../lib/supabase';
import { useAuth } from '../../auth/hooks/useAuth';
import type { HTMAResult } from '../../../lib/database.types';

interface UseHTMAReturn {
  results: HTMAResult[];
  latestResult: HTMAResult | null;
  loading: boolean;
  error: string | null;
}

export function useHTMA(): UseHTMAReturn {
  const { user } = useAuth();
  const [results, setResults] = React.useState<HTMAResult[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!user) return;

    const fetchResults = async () => {
      const { data, error: queryError } = await supabase
        .from('htma_results')
        .select('*')
        .eq('patient_id', user.id)
        .order('collection_date', { ascending: false });

      if (queryError) {
        setError(queryError.message);
      } else {
        setResults((data as HTMAResult[]) || []);
      }
      setLoading(false);
    };

    fetchResults();
  }, [user]);

  return {
    results,
    latestResult: results[0] ?? null,
    loading,
    error,
  };
}
