import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchMetrics } from '@/lib/api';
import type { MetricsPayload, FilterParams } from '@/types';

export function useMetrics(filters: FilterParams) {
  const [data, setData] = useState<MetricsPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const filtersRef = useRef(filters);

  useEffect(() => {
    filtersRef.current = filters;
  }, [filters]);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchMetrics(filtersRef.current);
      setData(result);
    } catch {
      setError('No se pudo cargar metricas. Es posible que el servidor este dormido.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void load();
    }, 0);

    return () => clearTimeout(timer);
  }, [load, filters.from, filters.to, filters.region, filters.category]);

  return { data, setData, loading, error, refetch: load };
}