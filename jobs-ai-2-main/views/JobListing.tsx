
import React, { useState, useMemo } from 'react';
import type { Job, Company } from '../types';
import { JobCard } from '../components/JobCard';
import { ApplyModal } from '../components/ApplyModal';
import { SearchIcon } from '../components/icons/Icons';

interface JobListingProps {
  jobs: Job[];
  companies: Company[];
  onApply: (jobId: number, resumeUrl: string, resumeText: string) => void;
}

export const JobListing: React.FC<JobListingProps> = ({ jobs, companies, onApply }) => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ category: string; type: string }>({ category: 'All', type: 'All' });

  const categories = useMemo(() => ['All', ...new Set(jobs.map(j => j.category))], [jobs]);
  const types = useMemo(() => ['All', ...new Set(jobs.map(j => j.type))], [jobs]);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const company = companies.find(c => c.id === job.company_id);
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        company?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filters.category === 'All' || job.category === filters.category;
      const matchesType = filters.type === 'All' || job.type === filters.type;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [jobs, companies, searchTerm, filters]);

  return (
    <div>
      <div className="bg-surface p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Find Your Next Opportunity</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative md:col-span-3">
            <input
              type="text"
              placeholder="Search by title, company, or keyword..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full p-3 pl-10 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary transition"
            />
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-secondary" />
          </div>
          <div>
             <label htmlFor="category-filter" className="block text-sm font-medium text-text-secondary mb-1">Category</label>
             <select id="category-filter" value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value }))} className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary transition bg-white">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="type-filter" className="block text-sm font-medium text-text-secondary mb-1">Job Type</label>
            <select id="type-filter" value={filters.type} onChange={e => setFilters(f => ({ ...f, type: e.target.value }))} className="w-full p-3 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary transition bg-white">
                {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map(job => (
          <JobCard
            key={job.id}
            job={job}
            company={companies.find(c => c.id === job.company_id)}
            onApply={() => setSelectedJob(job)}
          />
        ))}
      </div>

      {selectedJob && (
        <ApplyModal
          job={selectedJob}
          company={companies.find(c => c.id === selectedJob.company_id)}
          onClose={() => setSelectedJob(null)}
          onApply={onApply}
        />
      )}
    </div>
  );
};
