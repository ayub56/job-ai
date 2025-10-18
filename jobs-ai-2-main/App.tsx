
import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { JobListing } from './views/JobListing';
import { RecruiterDashboard } from './views/RecruiterDashboard';
import { useMockData } from './hooks/useMockData';
import type { User, Application, Role } from './types';

const App: React.FC = () => {
  const { users, jobs, companies, applications: initialApplications } = useMockData();
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [currentUser, setCurrentUser] = useState<User>(users[0]);

  const handleRoleChange = (role: Role) => {
    const newUser = users.find(u => u.role === role);
    if (newUser) {
      setCurrentUser(newUser);
    }
  };

  const handleApply = (jobId: number, resumeUrl: string, resumeText: string) => {
    const newApplication: Application = {
      id: applications.length + 1,
      job_id: jobId,
      user_id: currentUser.id,
      resume_url: resumeUrl,
      resume_text: resumeText,
      applicant_name: currentUser.name,
      applicant_email: currentUser.email,
    };
    setApplications(prev => [...prev, newApplication]);
  };

  const currentView = useMemo(() => {
    if (currentUser.role === 'student') {
      return <JobListing jobs={jobs} companies={companies} onApply={handleApply} />;
    }
    if (currentUser.role === 'recruiter') {
      const recruiterJobs = jobs.filter(job => job.company_id === currentUser.company_id);
      return <RecruiterDashboard recruiterJobs={recruiterJobs} applications={applications} companies={companies} />;
    }
    return null;
  }, [currentUser, jobs, companies, applications]);

  return (
    <div className="min-h-screen bg-background">
      <Header currentUser={currentUser} onRoleChange={handleRoleChange} />
      <main className="container mx-auto p-4 md:p-8">
        {currentView}
      </main>
    </div>
  );
};

export default App;
