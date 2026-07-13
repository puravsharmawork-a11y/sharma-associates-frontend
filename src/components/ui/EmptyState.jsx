import { Inbox } from 'lucide-react';

// Shown when a list (projects, enquiries, etc.) has no data yet.
// Speaks in the interface's voice — states what's missing, not an apology.
export default function EmptyState({ icon: Icon = Inbox, title = 'Nothing here yet', description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-3 py-20 px-6 border border-dashed border-charcoal/15 rounded-2xl">
      <Icon size={26} className="text-graphite/60" />
      <p className="font-display text-lg font-semibold text-ink">{title}</p>
      {description && <p className="text-sm text-graphite max-w-sm">{description}</p>}
      {action}
    </div>
  );
}
