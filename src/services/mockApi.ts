export type Job = {
  id: string;
  role: string;
  skill: string[];
  experienceLevel: string;
  location: string;
  budget?: number | null;
  noticePeriod?: string | null;
  remark?: string;
  status: 'open' | 'on-hold' | 'closed';
  createdAt: number;
};

export type Candidate = {
  id: string;
  jobId: string;
  name: string;
  mobile: string;
  skill: string[];
  experience: string;
  status: 'applied' | 'screening' | 'interview' | 'offered' | 'rejected' | 'hired';
  createdAt: number;
};

let jobs: Job[] = [
  { id: 'j1', role: 'Frontend Developer', skill: ['React','Angular'], experienceLevel: 'Mid', location: 'Bengaluru', budget: 80000, noticePeriod: '1 month', remark: 'Build UI', status: 'open', createdAt: Date.now() - 1000000 },
  { id: 'j2', role: 'Backend Developer', skill: ['Node','AWS'], experienceLevel: 'Senior', location: 'Remote', budget: 120000, noticePeriod: '2 months', remark: 'APIs', status: 'on-hold', createdAt: Date.now() - 2000000 }
];

let candidates: Candidate[] = [
  { id: 'c1', jobId: 'j1', name: 'Amit', mobile: '+919999999999', skill: ['React'], experience: '3 years', status: 'applied', createdAt: Date.now() - 500000 },
  { id: 'c2', jobId: 'j1', name: 'Sana', mobile: '+919888888888', skill: ['Angular'], experience: '2 years', status: 'screening', createdAt: Date.now() - 400000 },
  { id: 'c3', jobId: 'j2', name: 'Rahul', mobile: '+919777777777', skill: ['Node','AWS'], experience: '6 years', status: 'interview', createdAt: Date.now() - 300000 }
];

export const MockApi = {
  listJobs: (filters: any = {}) => {
    // simple filter implementation
    let res = jobs.slice();
    if (filters.experienceLevel) res = res.filter(j => j.experienceLevel === filters.experienceLevel);
    if (filters.status) res = res.filter(j => j.status === filters.status);
    if (filters.skill) res = res.filter(j => j.skill.includes(filters.skill));
    if (filters.location) res = res.filter(j => j.location.toLowerCase().includes(String(filters.location || '').toLowerCase()));
    const sort = filters.sort || 'createdAt_desc';
    if (sort === 'createdAt_asc') res.sort((a,b)=>a.createdAt-b.createdAt);
    else if (sort === 'role_asc') res.sort((a,b)=>a.role.localeCompare(b.role));
    else res.sort((a,b)=>b.createdAt-a.createdAt);
    return Promise.resolve(res);
  },
  createJob: (job: Partial<Job>) => {
    const id = 'j'+(jobs.length+1);
    const newJob: Job = { id, role: job.role||'Untitled', skill: job.skill||[], experienceLevel: job.experienceLevel||'Mid', location: job.location||'', budget: job.budget||null, noticePeriod: job.noticePeriod||null, remark: job.remark||'', status: 'open', createdAt: Date.now() };
    jobs.push(newJob);
    return Promise.resolve(newJob);
  },
  updateJobStatus: (id: string, status: any) => {
    const j = jobs.find(x=>x.id===id);
    if (j) j.status = status;
    return Promise.resolve({ id, status });
  },
  listCandidates: (jobId: string, filters: any={}) => {
    let res = candidates.filter(c=>c.jobId===jobId);
    if (filters.status) res = res.filter(c=>c.status===filters.status);
    if (filters.skill) res = res.filter(c=>c.skill.includes(filters.skill));
    return Promise.resolve(res);
  },
  updateCandidateStatus: (id: string, status: any) => {
    const c = candidates.find(x=>x.id===id);
    if (c) c.status = status;
    return Promise.resolve({ id, status });
  }
};
