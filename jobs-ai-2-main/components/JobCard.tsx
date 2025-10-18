
import React from 'react';
import type { Job, Company } from '../types';
import { LocationMarkerIcon, BriefcaseIcon, ClockIcon } from './icons/Icons';

interface JobCardProps {
  job: Job;
  company?: Company;
  onApply: () => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, company, onApply }) => {
  return (
    <div className="bg-surface rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col p-6 border border-transparent hover:border-primary">
      <div className="flex items-start space-x-4 mb-4">
        <img src={company?.logo_url} alt={`${company?.name} logo`} className="h-12 w-12 rounded-md object-contain flex-shrink-0 mt-1" />
        <div>
          <h3 className="text-lg font-bold text-text-primary">{job.title}</h3>
          <p className="text-md text-text-secondary">{company?.name}</p>
        </div>
      </div>
      <p className="text-sm text-text-secondary flex-grow mb-4 line-clamp-3">{job.description}</p>
      <div className="flex flex-wrap gap-2 mb-4 text-xs">
        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full flex items-center gap-1"><BriefcaseIcon className="h-3 w-3" /> {job.category}</span>
        <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full flex items-center gap-1"><ClockIcon className="h-3 w-3" /> {job.type}</span>
      </div>
      <button
        onClick={onApply}
        className="w-full mt-auto bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-blue-800 transition-colors duration-300"
      >
        Apply Now
      </button>
    </div>
  );
};
