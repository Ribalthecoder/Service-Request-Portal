import type {
  ServiceRequest,
  CreateRequestPayload,
  UpdateRequestPayload,
} from '../types/request';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
const BASE_URL = `${API_URL}/requests`;

export async function getRequests(search?: string): Promise<ServiceRequest[]> {
  const url = search ? `${BASE_URL}?search=${encodeURIComponent(search)}` : BASE_URL;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch requests');
  return res.json();
}

export async function getRequest(id: number): Promise<ServiceRequest> {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error('Failed to fetch request');
  return res.json();
}

export async function createRequest(payload: CreateRequestPayload): Promise<ServiceRequest> {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to create request');
  return res.json();
}

export async function updateRequest(id: number, payload: UpdateRequestPayload): Promise<ServiceRequest> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to update request');
  return res.json();
}

export async function deleteRequest(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete request');
}
