import apiClient from './client';
import { OptimizationResult } from '../types/optimization';

export const runKnapsackOptimization = async (budgetUsd: number, minRoiPct: number = 0): Promise<OptimizationResult> => {
  const res = await apiClient.post<OptimizationResult>('/optimize/knapsack', {
    budget_usd: budgetUsd,
    min_roi_pct: minRoiPct,
  });
  return res.data;
};
