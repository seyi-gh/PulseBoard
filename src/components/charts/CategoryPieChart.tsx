import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#34d399', '#6366f1', '#f59e0b', '#ef4444', '#3b82f6'];

interface Props {
  data: { category: string; revenue: number }[];
}

export function CategoryPieChart({ data }: Props) {
  return (
    <div className='bg-neutral-900 border border-neutral-800 rounded-xl p-5'>
      <h2 className='text-sm text-neutral-500 uppercase tracking-widest mb-4'>Revenue by category</h2>
      <ResponsiveContainer width='100%' height={220}>
        <PieChart>
          <Pie data={data} dataKey='revenue' nameKey='category' cx='50%' cy='50%' outerRadius={80}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#171717', border: '1px solid #262626', borderRadius: 8 }}
            itemStyle={{ color: '#fff' }}
          />
          <Legend wrapperStyle={{ fontSize: 12, color: '#737373' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}