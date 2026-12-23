import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAllProjects, getProjectBySlug } from '@/lib/projects';

export function generateStaticParams() { return getAllProjects().map(({ slug }) => ({ id: slug })); }
export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const project = getProjectBySlug(params.id);
  return project ? { title: project.title, description: project.description } : {};
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = getProjectBySlug(params.id);
  if (!project) notFound();
  return <><header className="page-intro"><span className="eyebrow">Case study / {project.status}</span><h1 className="page-title">{project.title}</h1><p className="body-copy">{project.tagline}</p><div className="actions">{project.links.github && <a className="button-link" href={project.links.github} target="_blank" rel="noreferrer">Source ↗</a>}{project.links.live && <a className="button-link secondary" href={project.links.live} target="_blank" rel="noreferrer">Live prototype ↗</a>}</div></header>{project.image && <Image className="project-hero-image" src={project.image} alt={`${project.title} interface`} width={1400} height={800} priority />}{project.sections?.map((section) => <section className="content-section" key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}<section className="content-section"><h2>Built with</h2><div className="tags">{project.technologies.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div></section><div className="actions"><Link className="arrow-link" href="/projects">← ALL PROJECTS</Link></div></>;
}
