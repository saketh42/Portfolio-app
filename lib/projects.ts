export type ProjectStatus = 'completed' | 'ongoing' | 'experimental';

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  image?: string;
  gallery?: string[];
  links: { github?: string; live?: string };
  sections?: { heading: string; body: string }[];
}

export const projects: Project[] = [{
  slug: 'hopelens', title: 'HopeLens', tagline: 'A privacy-conscious mental health risk assessment prototype.',
  description: 'An educational prototype combining a React frontend, Spring Boot backend, and FastAPI machine learning service to return risk assessments and supportive resources.',
  category: 'Web application', technologies: ['React', 'Spring Boot', 'Java', 'FastAPI', 'Python', 'scikit-learn'],
  status: 'experimental', featured: true, image: '/hopelens-0.png',
  gallery: ['/hopelens-1.png', '/hopelens-2.png', '/hopelens-3.png'],
  links: { github: 'https://github.com/saketh42/Hopelens', live: 'https://hopelens.onrender.com/' },
  sections: [
    { heading: 'Context', body: 'HopeLens is an educational prototype exploring early awareness of mental health challenges. It is not intended for clinical use.' },
    { heading: 'What it does', body: 'A user-facing form sends input through a Spring Boot API to a FastAPI machine learning service. The interface presents a risk result and supportive resources.' },
    { heading: 'Privacy approach', body: 'The prototype is described as not storing or sharing user data.' },
  ],
}];

if (new Set(projects.map(({ slug }) => slug)).size !== projects.length) throw new Error('Project slugs must be unique');

export const getAllProjects = () => projects;
export const getFeaturedProjects = () => projects.filter(({ featured }) => featured);
export const getProjectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
