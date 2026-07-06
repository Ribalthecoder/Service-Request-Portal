import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { ServiceRequest } from '../types/request';
import { getRequest } from '../api/requests';
import PageHeader from '../components/PageHeader';
import { IconPencil } from '../components/icons';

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
const categoryLabels: Record<string, string> = {
  IT: 'IT',
  HR: 'HR',
  FACILITIES: 'Facilities',
  FINANCE: 'Finance',
};

export default function RequestDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState<ServiceRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getRequest(Number(id))
      .then(setRequest)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="text-[var(--color-text-muted)] text-sm px-6 py-10 max-w-3xl mx-auto">Loading...</p>;
  }

  if (error || !request) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-10">
        <p className="text-[var(--color-text-muted)] text-sm mb-4">Request not found.</p>
        <button onClick={() => navigate('/')} className="text-sm text-indigo-400 hover:text-indigo-300">
          &larr; Back to dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <button onClick={() => navigate('/')} className="text-sm text-indigo-400 hover:text-indigo-300 mb-6 inline-block">
        &larr; Back to dashboard
      </button>

      <PageHeader
        title={request.title}
        subtitle={`Request #${request.id} · ${categoryLabels[request.category]}`}
        action={
          <button
            onClick={() => navigate(`/edit/${request.id}`)}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <IconPencil className="w-4 h-4" />
            Edit
          </button>
        }
      />

      <div className="flex flex-wrap gap-2 mb-6">
        <span className={`inline-block px-2 py-0.5 rounded-md border text-xs ${statusStyles[request.status]}`}>
          {request.status.replace('_', ' ')}
        </span>
        <span className={`inline-block px-2 py-0.5 rounded-md border text-xs ${priorityStyles[request.priority]}`}>
          {request.priority.charAt(0) + request.priority.slice(1).toLowerCase()} priority
        </span>
      </div>

      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-6 mb-6">
        <h2 className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)] mb-2">
          Description
        </h2>
        <p className="text-sm text-[var(--color-text)] whitespace-pre-wrap">{request.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <h3 className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)] mb-1">
            Requester
          </h3>
          <p className="text-[var(--color-text)]">{request.requesterName}</p>
        </div>
        <div>
          <h3 className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)] mb-1">
            Department
          </h3>
          <p className="text-[var(--color-text)]">{categoryLabels[request.category]}</p>
        </div>
        <div>
          <h3 className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)] mb-1">
            Created
          </h3>
          <p className="text-[var(--color-text)]">
            {new Date(request.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
          </p>
        </div>
        <div>
          <h3 className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-muted)] mb-1">
            Last Updated
          </h3>
          <p className="text-[var(--color-text)]">
            {new Date(request.updatedAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
          </p>
        </div>
      </div>
    </div>
  );
}
