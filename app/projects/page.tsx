import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllProjects } from '@/lib/projects';

export const metadata: Metadata = { title: 'Projects' };

export default function Projects() {
  return <><header className="page-intro"><span className="eyebrow">Index / 01</span><h1 className="page-title">Projects</h1><p className="body-copy">A small catalogue of verified work and prototypes.</p></header><section className="section"><div className="project-list">{getAllProjects().map((project, index) => <article className="project-row" key={project.slug}><span className="project-index">0{index + 1}</span><div><h2>{project.title}</h2><p>{project.description}</p><div className="tags"><span className="tag">{project.status}</span>{project.technologies.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div></div><Link className="arrow-link" href={`/projects/${project.slug}`}>OPEN ↗</Link></article>)}</div></section></>;
}
