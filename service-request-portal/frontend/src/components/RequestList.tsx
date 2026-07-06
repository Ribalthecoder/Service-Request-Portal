import type { Category, ServiceRequest } from '../types/request';
import { IconPencil, IconTrash } from './icons';

interface RequestListProps {
  requests: ServiceRequest[];
  onView: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

const statusStyles: Record<string, string> = {
  OPEN: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  IN_PROGRESS: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  RESOLVED: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  CANCELLED: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
};
const priorityStyles: Record<string, string> = {
  LOW: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
  MEDIUM: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  HIGH: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  URGENT: 'bg-red-500/15 text-red-300 border-red-500/30',
};
const categoryLabels: Record<Category, string> = {
  IT: 'IT',
  HR: 'HR',
  FACILITIES: 'Facilities',
  FINANCE: 'Finance',
};
function titleCase(value: string) {
  return value.charAt(0) + value.slice(1).toLowerCase();
}
export default function RequestList({ requests, onView, onEdit, onDelete }: RequestListProps) {
  if (requests.length === 0) {
    return <p className="text-[var(--color-text-muted)] text-sm py-8 text-center">No requests found.</p>;
  }

  return (
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr className="border-b border-[var(--color-border)] text-left text-[var(--color-text-muted)]">
          <th className="py-2 font-medium text-xs uppercase tracking-wide">Title</th>
          <th className="py-2 font-medium text-xs uppercase tracking-wide">Department</th>
          <th className="py-2 font-medium text-xs uppercase tracking-wide">Priority</th>
          <th className="py-2 font-medium text-xs uppercase tracking-wide">Status</th>
          <th className="py-2 font-medium text-xs uppercase tracking-wide">Requester</th>
          <th className="py-2 font-medium text-xs uppercase tracking-wide">Created</th>
          <th className="py-2 font-medium text-xs uppercase tracking-wide">Actions</th>
        </tr>
      </thead>
      <tbody>
        {requests.map((r) => (
          <tr
            key={r.id}
            onClick={() => onView(r.id)}
            className="border-b border-[var(--color-border)] cursor-pointer hover:bg-[var(--color-surface)]"
          >
            <td className="py-3 font-medium">{r.title}</td>
            <td className="py-3 text-[var(--color-text-muted)]">{categoryLabels[r.category]}</td>
            <td className="py-3">
              <span className={`inline-block px-2 py-0.5 rounded-md border text-xs ${priorityStyles[r.priority]}`}>
                {titleCase(r.priority)}
              </span>
            </td>
            <td className="py-3">
              <span className={`inline-block px-2 py-0.5 rounded-md border text-xs ${statusStyles[r.status]}`}>
                {r.status.replace('_', ' ')}
              </span>
            </td>
            <td className="py-3 text-[var(--color-text-muted)]">{r.requesterName}</td>
            <td className="py-3 text-[var(--color-text-muted)]">
              {new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </td>
            <td className="py-3">
              <div className="inline-flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(r.id);
                  }}
                  aria-label="Edit request"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-indigo-300 hover:border-indigo-500/40 transition-colors"
                >
                  <IconPencil className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(r.id);
                  }}
                  aria-label="Delete request"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-md border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-red-300 hover:border-red-500/40 transition-colors"
                >
                  <IconTrash className="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}




