
import React, { useState, useMemo } from 'react';
import type { Job, Application, Company } from '../types';
import { ApplicationCard } from '../components/ApplicationCard';
import { AnalysisModal } from '../components/AnalysisModal';
import { ChevronDownIcon, ChevronUpIcon } from '../components/icons/Icons';

interface RecruiterDashboardProps {
  recruiterJobs: Job[];
  applications: Application[];
  companies: Company[];
}

export const RecruiterDashboard: React.FC<RecruiterDashboardProps> = ({ recruiterJobs, applications, companies }) => {
  const [selectedApplication, setSelectedApplication] = useState<{ application: Application; job: Job } | null>(null);
  const [expandedJobs, setExpandedJobs] = useState<Set<number>>(new Set(recruiterJobs.map(j => j.id)));

  const toggleJobExpansion = (jobId: number) => {
    setExpandedJobs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  };

  const applicationsByJob = useMemo(() => {
    return recruiterJobs.reduce<Record<number, Application[]>>((acc, job) => {
      acc[job.id] = applications.filter(app => app.job_id === job.id);
      return acc;
    }, {});
  }, [recruiterJobs, applications]);

  return (
    <div>
      <h2 className="text-3xl font-bold text-text-primary mb-6">Recruiter Dashboard</h2>
      <div className="space-y-6">
        {recruiterJobs.length > 0 ? recruiterJobs.map(job => (
          <div key={job.id} className="bg-surface rounded-lg shadow-md overflow-hidden">
            <button
              className="w-full text-left p-4 flex justify-between items-center bg-slate-50 hover:bg-slate-100"
              onClick={() => toggleJobExpansion(job.id)}
            >
              <div>
                <h3 className="text-xl font-semibold text-primary">{job.title}</h3>
                <p className="text-sm text-text-secondary">{applicationsByJob[job.id]?.length || 0} applications</p>
              </div>
              {expandedJobs.has(job.id) ? <ChevronUpIcon className="h-6 w-6 text-text-secondary" /> : <ChevronDownIcon className="h-6 w-6 text-text-secondary" />}
            </button>
            {expandedJobs.has(job.id) && (
              <div className="p-4 border-t border-slate-200">
                {applicationsByJob[job.id]?.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {applicationsByJob[job.id].map(app => (
                      <ApplicationCard
                        key={app.id}
                        application={app}
                        onAnalyze={() => setSelectedApplication({ application: app, job })}
                      />
                    ))}
                  </div>
                ) : (
                  <p className="text-text-secondary italic text-center py-4">No applications received yet.</p>
                )}
              </div>
            )}
          </div>
        )) : <p>You have not posted any jobs.</p>}
      </div>

      {selectedApplication && (
        <AnalysisModal
          application={selectedApplication.application}
          job={selectedApplication.job}
          onClose={() => setSelectedApplication(null)}
        />
      )}
    </div>
  );
};
