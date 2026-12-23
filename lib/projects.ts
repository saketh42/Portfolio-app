export type ProjectStatus = 'completed' | 'ongoing';
export type ProjectArtwork = 'hopelens' | 'terminal' | 'simulation';

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Software' | 'AI / Data' | 'Experiments';
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  artwork: ProjectArtwork;
  links: { github?: string; live?: string };
  overview?: string;
  build?: string;
}

export const projects: Project[] = [
  {
    slug: 'hopelens', title: 'HopeLens', tagline: 'A mental wellness full-stack platform.',
    description: 'An educational prototype combining a React frontend, Spring Boot backend, and FastAPI machine learning service to return risk assessments and supportive resources.',
    category: 'AI / Data', technologies: ['React', 'Spring Boot', 'FastAPI'], status: 'completed', featured: true, artwork: 'hopelens',
    links: { github: 'https://github.com/saketh42/Hopelens', live: 'https://hopelens.onrender.com/' },
    overview: 'HopeLens explores early awareness of mental health challenges through a privacy-conscious educational prototype. It is not intended for clinical use.',
    build: 'A React interface sends input through a Spring Boot API to a FastAPI machine-learning service. The interface presents a risk result and supportive resources.',
  },
  {
    slug: 'steganography-toolkit', title: 'Steganography Toolkit', tagline: 'Python encryption and image steganography.',
    description: 'A Python project exploring encryption and hiding payloads in images.',
    category: 'Software', technologies: ['Python', 'Cryptography', 'PIL'], status: 'completed', featured: true, artwork: 'terminal', links: {},
  },
  {
    slug: 'driving-simulation', title: 'Driving Simulation', tagline: 'Manual-driving simulator, with reinforcement learning planned next.',
    description: 'A manually drivable track simulation intended for later reinforcement-learning integration.',
    category: 'Experiments', technologies: ['Python', 'Gymnasium', 'Pygame'], status: 'ongoing', featured: true, artwork: 'simulation', links: {},
  },
];

if (new Set(projects.map(({ slug }) => slug)).size !== projects.length) throw new Error('Project slugs must be unique');

export const getAllProjects = () => projects;
export const getFeaturedProjects = () => projects.filter(({ featured }) => featured);
export const getProjectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
