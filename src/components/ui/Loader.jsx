import { Loader2 } from 'lucide-react';

export default function Loader({ label = 'Loading', className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 py-20 text-graphite ${className}`}>
      <Loader2 size={22} className="animate-spin" />
      <span className="spec-label">{label}</span>
    </div>
  );
}
