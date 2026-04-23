import type { FilterParams } from '@/types';

const REGIONS = ['', 'North', 'South', 'East', 'West', 'Central'];
const CATEGORIES = ['', 'Electronics', 'Clothing', 'Food', 'Books', 'Sports'];

interface Props {
  filters: FilterParams;
  onChange: (f: FilterParams) => void;
  onExport: () => void;
}

export function Filters({ filters, onChange, onExport }: Props) {
  const set = (key: keyof FilterParams) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    onChange({ ...filters, [key]: e.target.value || undefined });

  const inputCls = 'bg-neutral-900 border border-neutral-800 text-neutral-200 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-600';

  return (
    <div className='flex flex-wrap gap-3 items-center'>
      <input type='date' className={inputCls} value={filters.from ?? ''} onChange={set('from')} />
      <input type='date' className={inputCls} value={filters.to ?? ''} onChange={set('to')} />
      <select className={inputCls} value={filters.region ?? ''} onChange={set('region')}>
        {REGIONS.map(r => <option key={r} value={r}>{r || 'All regions'}</option>)}
      </select>
      <select className={inputCls} value={filters.category ?? ''} onChange={set('category')}>
        {CATEGORIES.map(c => <option key={c} value={c}>{c || 'All categories'}</option>)}
      </select>
      <button
        onClick={onExport}
        className='ml-auto bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-sm px-4 py-2 rounded-lg transition-colors'
      >
        Export CSV
      </button>
    </div>
  );
}