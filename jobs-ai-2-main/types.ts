
export type Role = 'student' | 'recruiter';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  company_id?: number;
}

export interface Company {
  id: number;
  name: string;
  logo_url: string;
}

export interface Job {
  id: number;
  title: string;
  description: string;
  company_id: number;
  category: 'Engineering' | 'Design' | 'Marketing' | 'Product';
  type: 'Full-time' | 'Part-time' | 'Internship';
}

export interface Application {
  id: number;
  job_id: number;
  user_id: number;
  resume_url: string;
  resume_text: string;
  applicant_name: string;
  applicant_email: string;
}

export interface ResumeAnalysis {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suitability_score: number;
  interview_questions: string[];
}
