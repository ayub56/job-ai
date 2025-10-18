
import React, { useState } from 'react';
import type { Job, Company } from '../types';
import { Modal } from './Modal';
import { UploadIcon } from './icons/Icons';
import { MOCK_RESUME_TEXT } from '../hooks/useMockData';

interface ApplyModalProps {
  job: Job;
  company?: Company;
  onClose: () => void;
  onApply: (jobId: number, resumeUrl: string, resumeText: string) => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({ job, company, onClose, onApply }) => {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
      setError('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      setError('Please upload your resume.');
      return;
    }
    setIsSubmitting(true);
    // Simulate upload delay
    setTimeout(() => {
      // In a real app, you would upload the file and get a URL.
      // Here, we'll just use the file name and mock text.
      onApply(job.id, resumeFile.name, MOCK_RESUME_TEXT);
      setIsSubmitting(false);
      onClose();
    }, 1500);
  };

  return (
    <Modal isOpen={true} onClose={onClose} title={`Apply to ${job.title}`}>
      <form onSubmit={handleSubmit}>
        <div className="flex items-start space-x-4 mb-4">
          <img src={company?.logo_url} alt={`${company?.name} logo`} className="h-16 w-16 rounded-md object-contain" />
          <div>
            <h3 className="text-lg font-semibold text-text-primary">{job.title}</h3>
            <p className="text-text-secondary">{company?.name}</p>
          </div>
        </div>
        <p className="text-sm text-text-secondary mb-6">{job.description}</p>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-text-primary mb-2">Upload Resume</label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <UploadIcon className="mx-auto h-12 w-12 text-text-secondary" />
              <div className="flex text-sm text-gray-600">
                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-blue-700 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.doc,.docx,.txt"/>
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">PDF, DOC, DOCX, TXT up to 10MB</p>
            </div>
          </div>
          {resumeFile && <p className="text-sm text-accent mt-2">Selected: {resumeFile.name}</p>}
          {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
        </div>

        <div className="flex justify-end pt-4 border-t border-slate-200">
          <button type="button" onClick={onClose} className="bg-slate-200 text-text-primary font-bold py-2 px-4 rounded-md mr-2 hover:bg-slate-300 transition-colors">Cancel</button>
          <button type="submit" disabled={isSubmitting} className="bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-blue-800 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed">
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
