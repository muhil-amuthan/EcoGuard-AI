import apiClient from './client';
import { ForecastPoint, SimulatorParams, SimulatorResult } from '../types/optimization';

export const getForecastProjections = async (horizonMonths: number = 12, targetReductionPct: number = 15): Promise<ForecastPoint[]> => {
  const res = await apiClient.post<ForecastPoint[]>('/forecast/project', {
    horizon_months: horizonMonths,
    target_annual_reduction_pct: targetReductionPct,
  });
  return res.data;
};

export const runSimulation = async (params: SimulatorParams): Promise<SimulatorResult> => {
  const res = await apiClient.post<SimulatorResult>('/forecast/simulator', params);
  return res.data;
};
