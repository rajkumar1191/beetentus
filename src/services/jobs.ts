import api from './api';

export type Job = {
  id?: string;
  role: string;
  skill: string[];
  experienceLevel: string;
  location: string;
  budget?: number | null;
  noticePeriod?: string | null;
  remark?: string;
  remarkImageUrl?: string;
  status: 'open' | 'on-hold' | 'closed';
  createdAt?: number;
};

export const JobService = {
  create: (job: Job) => api.post('/jobs', job).then(r => r.data),
  list: (filters: any) => api.get('/jobs', { params: filters }).then(r => r.data.data || r.data),
  updateStatus: (id: string, status: string) => api.patch(`/jobs/${id}/status`, { status }).then(r => r.data)
};
