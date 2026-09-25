import { useState, useEffect } from 'react';
import { DecarbonizationAction } from '../types/action';
import { getRecommendations } from '../api/recommendationApi';

export const useRecommendations = (initialScope?: string) => {
  const [actions, setActions] = useState<DecarbonizationAction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchActions = async (scope?: string, maxCost?: number) => {
    setLoading(true);
    try {
      const res = await getRecommendations({ scope, maxCost });
      setActions(res);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch recommendations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActions(initialScope);
  }, [initialScope]);

  return { actions, loading, error, refetch: fetchActions };
};
