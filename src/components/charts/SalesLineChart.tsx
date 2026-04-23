import { format, parseISO } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface Props {
  data: { date: string; total: number }[];
}

export function SalesLineChart({ data }: Props) {
  return (
    <div className='bg-neutral-900 border border-neutral-800 rounded-xl p-5'>
      <h2 className='text-sm text-neutral-500 uppercase tracking-widest mb-4'>Sales over time</h2>
      <ResponsiveContainer width='100%' height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray='3 3' stroke='#262626' />
          <XAxis
            dataKey='date'
            tick={{ fill: '#737373', fontSize: 11 }}
            tickFormatter={(v) => format(parseISO(v as string), 'MMM d')}
          />
          <YAxis tick={{ fill: '#737373', fontSize: 11 }} />
          <Tooltip
            contentStyle={{ background: '#171717', border: '1px solid #262626', borderRadius: 8 }}
            labelStyle={{ color: '#a3a3a3' }}
            itemStyle={{ color: '#fff' }}
            labelFormatter={(v) => format(parseISO(v as string), 'MMM d, yyyy')}
          />
          <Line type='monotone' dataKey='total' stroke='#34d399' strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}