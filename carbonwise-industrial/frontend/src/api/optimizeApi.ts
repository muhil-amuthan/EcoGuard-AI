import client from './client';
import type { OptimizeResponse, SimulateResponse, TimelineResponse } from '../types';

export const createOptimizePlan = async (
  budget_inr: number,
  target_co2_tons?: number
): Promise<OptimizeResponse> => {
  const response = await client.post('/optimize/plan', {
    budget_inr,
    target_co2_tons,
  });
  return response.data;
};

export const simulateBudget = async (budget_inr: number): Promise<SimulateResponse> => {
  const response = await client.post('/optimize/simulate', { budget_inr });
  return response.data;
};

export const getTimeline = async (): Promise<TimelineResponse> => {
  const response = await client.get('/optimize/timeline');
  return response.data;
};
