import { STATUS_CONFIG, URGENCY_LEVELS } from '../../data/constants';
import type { RequestStatus, UrgencyLevel } from '../../types';

export function StatusBadge({ status }: { status: RequestStatus }) {
  const cfg = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${cfg.badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  );
}

export function UrgencyBadge({ urgency }: { urgency: UrgencyLevel }) {
  const found = URGENCY_LEVELS.find((u) => u.value === urgency);
  const badgeClass = found
    ? found.badgeClass
    : 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${badgeClass}`}
    >
      {urgency}
    </span>
  );
}
