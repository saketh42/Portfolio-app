import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllProjects, getProjectBySlug } from '@/lib/projects';
import { ProjectArtwork } from '@/components/projects/project-card';

export function generateStaticParams() { return getAllProjects().map(({ slug }) => ({ id: slug })); }
export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const project = getProjectBySlug(params.id);
  return project ? { title: project.title, description: project.tagline } : {};
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = getProjectBySlug(params.id);
  if (!project) notFound();
  return <><header className="detail-header"><div className="breadcrumb">PROJECTS &nbsp; / &nbsp; {project.title.toUpperCase()}</div><h1 className="detail-title">{project.title}</h1><p className="detail-tagline">{project.tagline}</p><div className="tags detail-tags"><span className={`status ${project.status}`}>{project.status === 'ongoing' ? 'IN PROGRESS' : 'COMPLETED'}</span>{project.technologies.map((technology) => <span className="tag" key={technology}>{technology.toUpperCase()}</span>)}</div></header><section className="detail-preview" aria-label={`${project.title} visual preview`}>{project.artwork === 'hopelens' ? <><aside>HOPELENS / PRODUCT</aside><main><h2>Good evening.</h2><p>A considered space for reflection, journaling and personal wellbeing.</p></main></> : <ProjectArtwork type={project.artwork} large />}</section>{(project.links.github || project.links.live) && <nav className="detail-actions" aria-label="Project links">{project.links.github && <a href={project.links.github} target="_blank" rel="noreferrer">VIEW REPOSITORY ↗</a>}{project.links.live && <a href={project.links.live} target="_blank" rel="noreferrer">LIVE DEMO ↗</a>}</nav>}{(project.overview || project.build) && <section className="detail-sections">{project.overview && <article className="detail-section"><span className="eyebrow">01 / OVERVIEW</span><h2>The problem</h2><p>{project.overview}</p></article>}{project.build && <article className="detail-section"><span className="eyebrow">02 / BUILD</span><h2>How it works</h2><p>{project.build}</p></article>}</section>}</>;
}
