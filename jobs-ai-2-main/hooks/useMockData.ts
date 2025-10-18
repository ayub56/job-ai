
import type { User, Company, Job, Application } from '../types';

const MOCK_USERS: User[] = [
  { id: 1, name: 'Alex Johnson', email: 'alex.j@example.com', role: 'student' },
  { id: 2, name: 'Brenda Smith', email: 'brenda.s@techcorp.io', role: 'recruiter', company_id: 1 },
];

const MOCK_COMPANIES: Company[] = [
  { id: 1, name: 'TechCorp', logo_url: 'https://picsum.photos/seed/techcorp/200/200' },
  { id: 2, name: 'Innovate LLC', logo_url: 'https://picsum.photos/seed/innovate/200/200' },
  { id: 3, name: 'DataDrive', logo_url: 'https://picsum.photos/seed/datadrive/200/200' },
  { id: 4, name: 'DesignMinds', logo_url: 'https://picsum.photos/seed/designminds/200/200' },
];

const MOCK_JOBS: Job[] = [
  { 
    id: 1, 
    title: 'Frontend Developer Intern', 
    description: 'Join our dynamic frontend team to work on our flagship product. Experience with React, TypeScript, and Tailwind CSS is a plus. You will help build and maintain user-facing features.',
    company_id: 1, 
    category: 'Engineering',
    type: 'Internship'
  },
  { 
    id: 2, 
    title: 'UX/UI Designer', 
    description: 'We are looking for a creative UX/UI designer to shape the user experience of our mobile and web applications. Proficiency in Figma and a strong portfolio are required.',
    company_id: 4, 
    category: 'Design',
    type: 'Full-time'
  },
  { 
    id: 3, 
    title: 'Cloud Solutions Architect', 
    description: 'Design and implement scalable cloud infrastructure on AWS/GCP. Must have experience with containerization (Docker, Kubernetes) and infrastructure as code (Terraform).',
    company_id: 3, 
    category: 'Engineering',
    type: 'Full-time'
  },
  { 
    id: 4, 
    title: 'Digital Marketing Specialist', 
    description: 'Manage our social media presence, SEO/SEM campaigns, and email marketing efforts to drive growth and user acquisition. Data-driven mindset is essential.',
    company_id: 2, 
    category: 'Marketing',
    type: 'Part-time'
  },
  { 
    id: 5, 
    title: 'Senior Product Manager', 
    description: 'Lead the product lifecycle from discovery to launch. Collaborate with engineering, design, and marketing to deliver impactful products. 5+ years of PM experience required.',
    company_id: 1, 
    category: 'Product',
    type: 'Full-time'
  },
];

export const MOCK_RESUME_TEXT = `
Alex Johnson
alex.j@example.com | (123) 456-7890 | linkedin.com/in/alexj

--- SUMMARY ---
Highly motivated Computer Science student with a passion for web development and creating intuitive user experiences. Proficient in modern frontend technologies including React and TypeScript. Eager to apply academic knowledge and project experience in a professional setting.

--- EDUCATION ---
University of Technology, Stateville
Bachelor of Science in Computer Science | Expected May 2025
- GPA: 3.8/4.0
- Relevant Coursework: Data Structures, Algorithms, Web Development, Database Systems

--- PROJECTS ---
Job Board & Resume Builder (Personal Project)
- Developed a full-stack job board application using the MERN stack (MongoDB, Express, React, Node.js).
- Implemented user authentication with JWT and role-based access control for students and recruiters.
- Integrated a third-party API for AI-powered resume analysis.

E-commerce Website (Class Project)
- Built a responsive e-commerce site with features like product search, shopping cart, and checkout.
- Utilized React for the frontend and Firebase for backend services and database.

--- SKILLS ---
- Languages: JavaScript, TypeScript, Python, HTML, CSS
- Frameworks/Libraries: React, Node.js, Express, Tailwind CSS
- Databases: MongoDB, PostgreSQL, Firebase
- Tools: Git, Docker, Figma, Webpack
`;


const MOCK_APPLICATIONS: Application[] = [
  {
    id: 1,
    job_id: 5,
    user_id: 1,
    resume_url: 'Alex_Johnson_Resume.pdf',
    resume_text: MOCK_RESUME_TEXT,
    applicant_name: 'Alex Johnson',
    applicant_email: 'alex.j@example.com',
  },
];

export const useMockData = () => {
  return {
    users: MOCK_USERS,
    companies: MOCK_COMPANIES,
    jobs: MOCK_JOBS,
    applications: MOCK_APPLICATIONS,
  };
};
