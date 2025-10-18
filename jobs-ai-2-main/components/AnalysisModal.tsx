
import React, { useState, useEffect } from 'react';
import type { Application, Job, ResumeAnalysis } from '../types';
import { Modal } from './Modal';
import { analyzeResume } from '../services/geminiService';
import { Spinner } from './Spinner';
import { CheckCircleIcon, XCircleIcon, LightBulbIcon, DocumentTextIcon, SparklesIcon } from './icons/Icons';


interface AnalysisModalProps {
  application: Application;
  job: Job;
  onClose: () => void;
}

export const AnalysisModal: React.FC<AnalysisModalProps> = ({ application, job, onClose }) => {
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getAnalysis = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const result = await analyzeResume(application.resume_text, job.description);
        setAnalysis(result);
      } catch (err) {
        setError('Failed to analyze resume. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    getAnalysis();
  }, [application.resume_text, job.description]);
  
  const ScoreMeter: React.FC<{ score: number }> = ({ score }) => {
    const percentage = Math.min(Math.max(score, 0), 100);
    const color = percentage > 75 ? 'bg-accent' : percentage > 50 ? 'bg-yellow-500' : 'bg-red-500';
    return (
      <div className="w-full bg-slate-200 rounded-full h-4">
        <div className={`${color} h-4 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    );
  };

  return (
    <Modal isOpen={true} onClose={onClose} title={`Analysis for ${application.applicant_name}`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-4 rounded-lg">
                 <h3 className="text-lg font-semibold text-text-primary mb-2 flex items-center"><DocumentTextIcon className="h-5 w-5 mr-2 text-primary" />Resume</h3>
                 <pre className="whitespace-pre-wrap font-sans text-sm text-text-secondary bg-white p-3 rounded-md h-96 overflow-y-auto border border-slate-200">{application.resume_text}</pre>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-text-primary mb-2 flex items-center"><SparklesIcon className="h-5 w-5 mr-2 text-primary" />AI Analysis</h3>
                {isLoading && <div className="flex justify-center items-center h-96"><Spinner /></div>}
                {error && <p className="text-red-500">{error}</p>}
                {analysis && !isLoading && (
                    <div className="space-y-4 text-sm h-96 overflow-y-auto pr-2">
                        <div>
                            <h4 className="font-semibold text-text-primary mb-2">Suitability Score: {analysis.suitability_score}/100</h4>
                            <ScoreMeter score={analysis.suitability_score} />
                        </div>
                        <div>
                            <h4 className="font-semibold text-text-primary mb-1">Summary</h4>
                            <p className="text-text-secondary">{analysis.summary}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-text-primary mb-1">Strengths</h4>
                            <ul className="list-none space-y-1">
                                {analysis.strengths.map((s, i) => <li key={i} className="flex items-start"><CheckCircleIcon className="h-4 w-4 text-accent mr-2 mt-0.5 flex-shrink-0" />{s}</li>)}
                            </ul>
                        </div>
                         <div>
                            <h4 className="font-semibold text-text-primary mb-1">Weaknesses</h4>
                            <ul className="list-none space-y-1">
                                {analysis.weaknesses.map((w, i) => <li key={i} className="flex items-start"><XCircleIcon className="h-4 w-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />{w}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-text-primary mb-1">Suggested Interview Questions</h4>
                            <ul className="list-none space-y-1">
                                {analysis.interview_questions.map((q, i) => <li key={i} className="flex items-start"><LightBulbIcon className="h-4 w-4 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />{q}</li>)}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </Modal>
  );
};
