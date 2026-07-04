import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { ServiceRequest, Category, Status, Priority } from '../types/request';
import { getRequest, createRequest, updateRequest } from '../api/requests';
import RequestForm from '../components/RequestForm';
import PageHeader from '../components/PageHeader';
import { IconPlus } from '../components/icons';

export default function RequestFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [existing, setExisting] = useState<ServiceRequest | undefined>(undefined);
  const [loading, setLoading] = useState(isEditing);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (id) {
      getRequest(Number(id))
        .then(setExisting)
        .finally(() => setLoading(false));
    }
  }, [id]);

   async function handleSubmit(data: {
    title: string;
    description: string;
    priority: Priority;
    category: Category;
    status?: Status;
    requesterName: string;
  }) {
    setSubmitting(true);
    try {
      if (isEditing && id) {
        await updateRequest(Number(id), data);
      } else {
        await createRequest(data);
      }
      navigate('/');
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <p className="text-[var(--color-text-muted)] text-sm px-6 py-10">Loading...</p>;
  }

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
      <RequestForm initialData={existing} onSubmit={handleSubmit} submitting={submitting} />
    </div>
  );
}