import { useEffect, useState } from 'react';
import { useMetrics } from '@/hooks/useMetrics';
import { useWebSocket } from '@/hooks/useWebSocket';
import { exportCSV, pingServer } from '@/lib/api';
import type { FilterParams, MetricsPayload } from '@/types';
import { StatCard } from '@/components/ui/StatCard';
import { Filters } from '@/components/ui/Filters';
import { SalesLineChart } from '@/components/charts/SalesLineChart';
import { RegionBarChart } from '@/components/charts/RegionBarChart';
import { CategoryPieChart } from '@/components/charts/CategoryPieChart';

type WakeStatus = 'idle' | 'waking' | 'failed';

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function fmt(n: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n);
}

export default function App() {
  const [filters, setFilters] = useState<FilterParams>({});
  const { data, setData, loading, error, refetch } = useMetrics(filters);
  const [wakeStatus, setWakeStatus] = useState<WakeStatus>('idle');
  const [toastVisible, setToastVisible] = useState(true);

  useWebSocket((live: MetricsPayload) => {
    setData(live);
  }, Boolean(data));

  useEffect(() => {
    const timer = setTimeout(() => setToastVisible(false), 9000);
    return () => clearTimeout(timer);
  }, []);

  async function wakeServer() {
    if (wakeStatus === 'waking') {
      return;
    }

    setWakeStatus('waking');

    for (let attempt = 1; attempt <= 18; attempt++) {
      try {
        await pingServer();
        await refetch();
        setWakeStatus('idle');
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 5000);
        return;
      } catch {
        await sleep(3000);
      }
    }

    setWakeStatus('failed');
  }

  return (
    <div className='min-h-screen bg-neutral-950 text-white'>
      <div className='max-w-7xl mx-auto px-6 py-10 flex flex-col gap-8'>

        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-2xl font-semibold tracking-tight'>Analytics</h1>
            <p className='text-sm text-neutral-500 mt-0.5'>E-commerce dashboard · real-time</p>
          </div>
        </div>

        <Filters
          filters={filters}
          onChange={setFilters}
          onExport={() => exportCSV(filters)}
        />

        {error && (
          <div className='bg-red-950 border border-red-800 text-red-300 text-sm px-4 py-3 rounded-lg'>
            {error}
          </div>
        )}

        {!data && error && (
          <div className='bg-cyan-950/40 border border-cyan-700/70 text-cyan-100 text-sm px-4 py-3 rounded-lg flex flex-col gap-3'>
            <p>
              Si el backend esta en Render Free, puede tardar en despertar. Presiona el boton y espera la respuesta.
            </p>
            <div className='flex items-center gap-3'>
              <button
                type='button'
                onClick={wakeServer}
                disabled={wakeStatus === 'waking'}
                className='px-3 py-2 rounded-md bg-cyan-500 text-neutral-950 font-semibold disabled:opacity-60 disabled:cursor-not-allowed'
              >
                {wakeStatus === 'waking' ? 'Despertando servidor...' : 'Despertar servidor'}
              </button>
              {wakeStatus === 'failed' && (
                <span className='text-amber-300'>
                  No respondio aun. Intenta de nuevo en unos segundos.
                </span>
              )}
            </div>
          </div>
        )}

        {loading && !data && (
          <div className='text-neutral-600 text-sm animate-pulse'>Loading metrics...</div>
        )}

        {data && (
          <>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
              <StatCard label='Total sales' value={fmt(data.totalSales)} live />
              <StatCard label='Active users' value={data.activeUsers.toLocaleString()} live />
              <StatCard label='Total orders' value={data.totalOrders.toLocaleString()} />
            </div>

            <SalesLineChart data={data.salesOverTime} />

            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <RegionBarChart data={data.revenueByRegion} />
              <CategoryPieChart data={data.revenueByCategory} />
            </div>
          </>
        )}

      </div>

      {toastVisible && (
        <div className='fixed left-4 bottom-4 z-50 max-w-xs bg-neutral-900/95 border border-cyan-700/60 text-cyan-100 text-xs sm:text-sm px-4 py-3 rounded-lg shadow-2xl'>
          Si la pantalla no carga datos, presiona "Despertar servidor" para iniciar el backend.
        </div>
      )}
    </div>
  );
}