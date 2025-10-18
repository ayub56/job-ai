
import React from 'react';
import type { Application } from '../types';
import { MailIcon, DocumentTextIcon, SparklesIcon } from './icons/Icons';

interface ApplicationCardProps {
  application: Application;
  onAnalyze: () => void;
}

export const ApplicationCard: React.FC<ApplicationCardProps> = ({ application, onAnalyze }) => {
  return (
    <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 hover:border-secondary transition-colors duration-200 flex flex-col justify-between">
      <div>
        <h4 className="font-semibold text-text-primary">{application.applicant_name}</h4>
        <div className="flex items-center space-x-2 text-sm text-text-secondary mt-1">
          <MailIcon className="h-4 w-4" />
          <span>{application.applicant_email}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary mt-1">
          <DocumentTextIcon className="h-4 w-4" />
          <span>{application.resume_url}</span>
        </div>
      </div>
      <button
        onClick={onAnalyze}
        className="w-full mt-4 bg-secondary text-white font-semibold py-2 px-3 rounded-md hover:bg-blue-600 transition-colors duration-300 flex items-center justify-center space-x-2"
      >
        <SparklesIcon className="h-5 w-5" />
        <span>Analyze Resume</span>
      </button>
    </div>
  );
};
