import { cn } from '../../lib/utils';

export function Avatar({ src, fallback, isOnline }: { src?: string; fallback: string; isOnline?: boolean }) {
  return (
    <div className="relative inline-block">
      <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200 flex items-center justify-center border border-slate-100">
        {src ? <img src={src} alt={fallback} className="w-full h-full object-cover" /> : <span className="text-slate-500 font-medium">{fallback[0]}</span>}
      </div>
      {isOnline && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />}
    </div>
  );
}

export function Badge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] flex items-center justify-center">
      {count > 99 ? '99+' : count}
    </span>
  );
}