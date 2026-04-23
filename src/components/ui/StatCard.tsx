interface Props {
  label: string;
  value: string;
  live?: boolean;
}

export function StatCard({ label, value, live }: Props) {
  return (
    <div className='bg-neutral-900 border border-neutral-800 rounded-xl p-5 flex flex-col gap-1'>
      <div className='flex items-center justify-between'>
        <span className='text-xs text-neutral-500 uppercase tracking-widest'>{label}</span>
        {live && (
          <span className='flex items-center gap-1 text-xs text-emerald-400'>
            <span className='w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse' />
            live
          </span>
        )}
      </div>
      <span className='text-2xl font-semibold text-white'>{value}</span>
    </div>
  );
}