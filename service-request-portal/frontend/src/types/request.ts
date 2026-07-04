export type Category = 'IT' | 'HR' | 'FACILITIES' | 'FINANCE';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type Status = 'OPEN' | 'IN_PROGRESS' | 'CANCELLED' | 'RESOLVED';

export interface ServiceRequest {
  id: number;
  title: string;
  description: string;
  category: Category;
  status: Status;
  priority: Priority;
  requesterName: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateRequestPayload {
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  requesterName: string;
}

export interface UpdateRequestPayload {
  title?: string;
  description?: string;
  category?: Category;
  priority?: Priority;
  requesterName?: string;
  status?: Status;
}