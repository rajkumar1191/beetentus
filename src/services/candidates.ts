import api from './api';

export type Candidate = {
  id?: string;
  jobId: string;
  name: string;
  mobile: string;
  skill: string[];
  experience: string;
  status: 'applied' | 'screening' | 'interview' | 'offered' | 'rejected' | 'hired';
  createdAt?: number;
};

export const CandidateService = {
  listByJob: (jobId: string, filters: any) => api.get(`/jobs/${jobId}/candidates`, { params: filters }).then(r => r.data.data || r.data),
  updateStatus: (id: string, status: string) => api.patch(`/candidates/${id}/status`, { status }).then(r => r.data)
};
