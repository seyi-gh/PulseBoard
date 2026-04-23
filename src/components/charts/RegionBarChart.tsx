import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface Props {
  data: { region: string; revenue: number }[];
}

export function RegionBarChart({ data }: Props) {
  return (
    <div className='bg-neutral-900 border border-neutral-800 rounded-xl p-5'>
      <h2 className='text-sm text-neutral-500 uppercase tracking-widest mb-4'>Revenue by region</h2>
      <ResponsiveContainer width='100%' height={220}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray='3 3' stroke='#262626' />
          <XAxis dataKey='region' tick={{ fill: '#737373', fontSize: 11 }} />
          <YAxis tick={{ fill: '#737373', fontSize: 11 }} />
          <Tooltip
            contentStyle={{ background: '#171717', border: '1px solid #262626', borderRadius: 8 }}
            itemStyle={{ color: '#fff' }}
          />
          <Bar dataKey='revenue' fill='#6366f1' radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}