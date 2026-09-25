import apiClient from './client';
import { DecarbonizationAction } from '../types/action';

export const getRecommendations = async (params?: { scope?: string; maxCost?: number }): Promise<DecarbonizationAction[]> => {
  const res = await apiClient.get<DecarbonizationAction[]>('/recommendations', {
    params: {
      scope: params?.scope,
      max_cost: params?.maxCost,
    },
  });
  return res.data;
};
