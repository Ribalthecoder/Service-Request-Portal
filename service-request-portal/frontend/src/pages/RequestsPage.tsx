import { useEffect, useState, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Category, Priority, ServiceRequest, Status } from '../types/request';
import { getRequests, deleteRequest } from '../api/requests';
import RequestList from '../components/RequestList';
import SearchBar from '../components/SearchBar';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { IconDevice, IconClock, IconSpinner, IconCheck, IconXCircle, IconPlus } from '../components/icons';
import ConfirmDialog from '../components/ConfirmDialog';

type StatusFilter = 'ALL' | Status;
type CategoryFilter = 'ALL' | Category;
type PriorityFilter = 'ALL' | Priority;

const selectClass =
  'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg px-3 py-2 text-sm text-[var(--color-text)] focus:outline-none focus:border-indigo-500/50';

const tabs: { key: StatusFilter; label: string }[] = [
  { key: 'ALL', label: 'All' },
  { key: 'OPEN', label: 'Open' },
  { key: 'IN_PROGRESS', label: 'In Progress' },
  { key: 'RESOLVED', label: 'Resolved' },
  { key: 'CANCELLED', label: 'Cancelled' },
];

export default function RequestsPage() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('ALL');
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('ALL');
  const [loading, setLoading] = useState(true);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const navigate = useNavigate();

  const loadRequests = useCallback(async (searchTerm: string) => {
    setLoading(true);
    try {
      const data = await getRequests(searchTerm || undefined);
      setRequests(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => loadRequests(search), 300);
    return () => clearTimeout(timeout);
  }, [search, loadRequests]);

 
  async function confirmDelete() {
    if (pendingDeleteId === null) return;
    await deleteRequest(pendingDeleteId);
    setPendingDeleteId(null);
    loadRequests(search);
  }

  const counts = useMemo(
    () => ({
      ALL: requests.length,
      OPEN: requests.filter((r) => r.status === 'OPEN').length,
      IN_PROGRESS: requests.filter((r) => r.status === 'IN_PROGRESS').length,
      RESOLVED: requests.filter((r) => r.status === 'RESOLVED').length,
      CANCELLED: requests.filter((r) => r.status === 'CANCELLED').length,
    }),
    [requests],
  );

  const filtered = useMemo(
    () =>
      requests.filter(
        (r) =>
          (statusFilter === 'ALL' || r.status === statusFilter) &&
          (categoryFilter === 'ALL' || r.category === categoryFilter) &&
          (priorityFilter === 'ALL' || r.priority === priorityFilter),
      ),
    [requests, statusFilter, categoryFilter, priorityFilter],
  );

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <PageHeader
        title="Service Request Dashboard"
        subtitle="Track, manage, and resolve internal service requests."
        action={
          <button
            onClick={() => navigate('/new')}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <IconPlus className="w-4 h-4" />
            New Request
          </button>
        }
      />

      <div className="flex flex-wrap gap-4 mb-6">
        <StatCard icon={<IconDevice className="w-4 h-4 text-indigo-300" />} iconClassName="bg-indigo-500/15" dotClassName="bg-indigo-400" value={counts.ALL} label="Total Requests" />
        <StatCard icon={<IconClock className="w-4 h-4 text-sky-300" />} iconClassName="bg-sky-500/15" dotClassName="bg-sky-400" value={counts.OPEN} label="Open" />
        <StatCard icon={<IconSpinner className="w-4 h-4 text-amber-300" />} iconClassName="bg-amber-500/15" dotClassName="bg-amber-400" value={counts.IN_PROGRESS} label="In Progress" />
        <StatCard icon={<IconCheck className="w-4 h-4 text-emerald-300" />} iconClassName="bg-emerald-500/15" dotClassName="bg-emerald-400" value={counts.RESOLVED} label="Resolved" />
        <StatCard icon={<IconXCircle className="w-4 h-4 text-gray-300" />} iconClassName="bg-gray-500/15" dotClassName="bg-gray-400" value={counts.CANCELLED} label="Cancelled" />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setStatusFilter(tab.key)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${statusFilter === tab.key
              ? 'bg-indigo-600 text-white'
              : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
              }`}
          >
            {tab.label}
            <span
              className={`px-1.5 py-0.5 rounded text-xs ${statusFilter === tab.key ? 'bg-white/20' : 'bg-[var(--color-surface)] border border-[var(--color-border)]'
                }`}
            >
              {counts[tab.key]}
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <SearchBar value={search} onChange={setSearch} />
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)} className={selectClass}>
          <option value="ALL">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="FACILITIES">Facilities</option>
          <option value="FINANCE">Finance</option>
        </select>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value as PriorityFilter)} className={selectClass}>
          <option value="ALL">All Priorities</option>
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
          <option value="URGENT">Urgent</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as StatusFilter)} className={selectClass}>
          <option value="ALL">All Statuses</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESOLVED">Resolved</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <p className="text-[var(--color-text-muted)] text-sm">Loading...</p>
      ) : (
       <RequestList
         requests={filtered}
         onView={(id) => navigate(`/requests/${id}`)}
         onEdit={(id) => navigate(`/edit/${id}`)}
         onDelete={setPendingDeleteId}
       />

      )}
      <ConfirmDialog
  open={pendingDeleteId !== null}
  title="Delete Request"
  message="Are you sure you want to delete this request? This action cannot be undone."
  onConfirm={confirmDelete}
  onCancel={() => setPendingDeleteId(null)}
/>
    </div>
  );
}