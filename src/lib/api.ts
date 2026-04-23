import axios from 'axios';
import type { MetricsPayload, FilterParams } from '@/types';

const client = axios.create({ baseURL: '/api' });

export async function fetchMetrics(filters: FilterParams): Promise<MetricsPayload> {
  const { data } = await client.get<MetricsPayload>('/metrics', { params: filters });
  return data;
}

export async function exportCSV(filters: FilterParams): Promise<void> {
  const { data } = await client.get<string>('/metrics/export', {
    params: filters,
    responseType: 'blob',
  });
  const url = URL.createObjectURL(new Blob([data]));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'report.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export async function pingServer(): Promise<void> {
  await axios.get('/health', {
    timeout: 8000,
  });
}