import client from './client';
import type { GridIntensity, DeviceControl } from '../types';

export const getGridIntensity = async (): Promise<GridIntensity> => {
  const response = await client.get('/grid/intensity');
  return response.data;
};

export const getLowCarbonWindows = async (threshold?: number): Promise<any[]> => {
  const params = threshold ? { threshold } : {};
  const response = await client.get('/grid/low-carbon-windows', { params });
  return response.data;
};

export const uploadGridData = async (file: File): Promise<any> => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await client.post('/grid/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const controlDevice = async (control: DeviceControl): Promise<any> => {
  const response = await client.post('/iot/control', control);
  return response.data;
};

export const getDeviceStatus = async (deviceId?: string): Promise<any> => {
  const params = deviceId ? { device_id: deviceId } : {};
  const response = await client.get('/iot/status', { params });
  return response.data;
};
