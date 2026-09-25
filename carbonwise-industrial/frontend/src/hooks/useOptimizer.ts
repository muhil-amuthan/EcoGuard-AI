import { useState } from 'react';
import { OptimizationResult } from '../types/optimization';
import { runKnapsackOptimization } from '../api/optimizerApi';

export const useOptimizer = () => {
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const optimize = async (budgetUsd: number, minRoiPct: number = 0) => {
    setLoading(true);
    try {
      const res = await runKnapsackOptimization(budgetUsd, minRoiPct);
      setResult(res);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Optimization failed');
    } finally {
      setLoading(false);
    }
  };

  return { result, loading, error, optimize };
};
