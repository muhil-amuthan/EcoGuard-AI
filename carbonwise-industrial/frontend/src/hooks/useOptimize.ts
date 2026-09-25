import { useState } from 'react';
import { createOptimizePlan, simulateBudget, getTimeline } from '../api/optimizeApi';
import type { OptimizeResponse, SimulateResponse, TimelineResponse } from '../types';

export function useOptimize() {
  const [plan, setPlan] = useState<OptimizeResponse | null>(null);
  const [simulation, setSimulation] = useState<SimulateResponse | null>(null);
  const [timeline, setTimeline] = useState<TimelineResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const optimize = async (budget: number, targetCo2?: number) => {
    setLoading(true);
    setError(null);
    try {
      const result = await createOptimizePlan(budget, targetCo2);
      setPlan(result);
      return result;
    } catch (err: any) {
      setError(err.message || 'Optimization failed');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const simulate = async (budget: number) => {
    setLoading(true);
    setError(null);
    try {
      const result = await simulateBudget(budget);
      setSimulation(result);
      return result;
    } catch (err: any) {
      setError(err.message || 'Simulation failed');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const fetchTimeline = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getTimeline();
      setTimeline(result);
      return result;
    } catch (err: any) {
      setError(err.message || 'Failed to fetch timeline');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { plan, simulation, timeline, loading, error, optimize, simulate, fetchTimeline };
}
