import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Category, Status, Priority, ServiceRequest } from '../types/request';


interface RequestFormProps {
  initialData?: ServiceRequest;
  onSubmit: (data: {
    title: string;
    description: string;
    priority: Priority;
    category: Category;
    requesterName: string;
    status?: Status;
  }) => void;
  submitting?: boolean;
}

const categories: Category[] = ['IT', 'HR', 'FACILITIES', 'FINANCE'];
const priorities: Priority[] = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];
const statuses: Status[] = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CANCELLED'];

export default function RequestForm({ initialData, onSubmit, submitting }: RequestFormProps) {
  const navigate = useNavigate();
  const isEditing = Boolean(initialData);

  const [title, setTitle] = useState(initialData?.title ?? '');
  const [category, setCategory] = useState<Category>(initialData?.category ?? 'IT');
  const [priority, setPriority] = useState<Priority>(initialData?.priority ?? 'MEDIUM');
  const [requesterName, setRequesterName] = useState(initialData?.requesterName ?? '');
  const [description, setDescription] = useState(initialData?.description ?? '');
  const [status, setStatus] = useState<Status>(initialData?.status ?? 'OPEN');

    function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({
      title,
      description,
      category,
      priority,
      requesterName,
      ...(isEditing ? { status } : {}),
    });
  }

  const inputClass =
    'w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm text-[var(--color-text)] focus:outline-none focus:border-indigo-500/50';


   return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6 max-w-md">
      <h2 className="text-lg font-semibold text-[var(--color-text)]">
        {isEditing ? 'Edit Service Request' : 'New Service Request'}
      </h2>
      <p className="text-sm text-[var(--color-text-muted)] mt-1 mb-6">
        Fill in the details below and submit to {isEditing ? 'save changes to' : 'submit'} this service request.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">Request Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="e.g. Laptop replacement request"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">Department</label>
            <select value={category} onChange={(e) => setCategory(e.target.value as Category)} className={inputClass}>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">Priority</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)} className={inputClass}>
              {priorities.map((p) => (
                <option key={p} value={p}>{p.charAt(0) + p.slice(1).toLowerCase()}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">Requester Name</label>
          <input
            type="text"
            value={requesterName}
            onChange={(e) => setRequesterName(e.target.value)}
            required
            placeholder="e.g. Jordan Blake"
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={4}
            placeholder="Add any additional context or details..."
            className={inputClass}
          />
        </div>

        {isEditing && (
          <div>
            <label className="block text-xs font-medium text-[var(--color-text-muted)] mb-1">Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value as Status)} className={inputClass}>
              {statuses.map((s) => (
                <option key={s} value={s}>{s.replace('_', ' ')}</option>
              ))}
            </select>
          </div>
        )}

        <div className="border-t border-[var(--color-border)] pt-4 flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            {submitting ? 'Saving...' : isEditing ? 'Save Changes' : 'Submit Request'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="border border-[var(--color-border)] text-[var(--color-text)] text-sm font-medium px-4 py-2 rounded-lg hover:bg-[var(--color-bg)] transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}