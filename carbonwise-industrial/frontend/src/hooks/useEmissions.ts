import { useState, useEffect } from 'react';
import {
  getEmissionSummary,
  getEmissionHistory,
  getForecast,
  getAnomalies,
  getHotspots,
} from '../api/emissionsApi';
import type {
  EmissionSummary,
  EmissionHistory,
  ForecastPoint,
  Anomaly,
  Hotspot,
} from '../types';

export function useEmissions(budget?: number) {
  const [summary, setSummary] = useState<EmissionSummary | null>(null);
  const [history, setHistory] = useState<EmissionHistory[]>([]);
  const [forecast, setForecast] = useState<ForecastPoint[]>([]);
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const [summaryData, historyData, forecastData, anomalyData, hotspotData] =
        await Promise.all([
          getEmissionSummary(budget),
          getEmissionHistory(),
          getForecast(),
          getAnomalies(),
          getHotspots(),
        ]);
      setSummary(summaryData);
      setHistory(historyData);
      setForecast(forecastData);
      setAnomalies(anomalyData);
      setHotspots(hotspotData);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch emission data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, [budget]);

  return { summary, history, forecast, anomalies, hotspots, loading, error, refresh: fetchAll };
}
