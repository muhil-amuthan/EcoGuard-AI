import client from './client';
import type {
  EmissionSummary,
  EmissionBreakdown,
  EmissionHistory,
  ForecastPoint,
  Anomaly,
  Hotspot,
} from '../types';

export const getEmissionSummary = async (budget?: number): Promise<EmissionSummary> => {
  const params = budget ? { budget } : {};
  const response = await client.get('/emissions/summary', { params });
  return response.data;
};

export const getEmissionBreakdown = async (): Promise<EmissionBreakdown[]> => {
  const response = await client.get('/emissions/breakdown');
  return response.data;
};

export const getEmissionHistory = async (): Promise<EmissionHistory[]> => {
  const response = await client.get('/emissions/history');
  return response.data;
};

export const getForecast = async (periods?: number): Promise<ForecastPoint[]> => {
  const params = periods ? { periods } : {};
  const response = await client.get('/ai/forecast', { params });
  return response.data;
};

export const getAnomalies = async (): Promise<Anomaly[]> => {
  const response = await client.get('/ai/anomalies');
  return response.data;
};

export const getHotspots = async (): Promise<Hotspot[]> => {
  const response = await client.get('/ai/hotspots');
  return response.data;
};

export const uploadCSV = async (file: File): Promise<any> => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await client.post('/data/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const addManualData = async (data: any): Promise<any> => {
  const response = await client.post('/data/manual', data);
  return response.data;
};
