import { useState, useEffect } from 'react';
import { ForecastPoint, SimulatorParams, SimulatorResult } from '../types/optimization';
import { getForecastProjections, runSimulation } from '../api/forecastApi';

export const useForecast = () => {
  const [forecastPoints, setForecastPoints] = useState<ForecastPoint[]>([]);
  const [simulationResult, setSimulationResult] = useState<SimulatorResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchForecast = async (horizonMonths: number = 12, targetPct: number = 15) => {
    setLoading(true);
    try {
      const pts = await getForecastProjections(horizonMonths, targetPct);
      setForecastPoints(pts);
    } catch (err) {
      console.error('Forecast error:', err);
    } finally {
      setLoading(false);
    }
  };

  const simulate = async (params: SimulatorParams) => {
    setLoading(true);
    try {
      const res = await runSimulation(params);
      setSimulationResult(res);
    } catch (err) {
      console.error('Simulator error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForecast();
  }, []);

  return { forecastPoints, simulationResult, loading, fetchForecast, simulate };
};
