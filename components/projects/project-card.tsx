import Link from 'next/link';
import type { Project } from '@/lib/projects';

export function ProjectArtwork({ type, large = false }: { type: Project['artwork']; large?: boolean }) {
  if (type === 'terminal') return <div className={`project-thumb terminal-thumb${large ? ' large-artwork' : ''}`} aria-hidden="true"><span>$ stego encode -i cover.png -m secret.txt</span><p>[✓] Encrypting message...<br />[✓] Embedding payload...<br />[✓] Saved: encoded.png</p></div>;
  if (type === 'simulation') return <div className={`project-thumb track-thumb${large ? ' large-artwork' : ''}`} aria-hidden="true"><span className="track-stripe" /><span className="track-line" /><span className="track-car" /><span className="track-label">TRACK / TEST RUN 01</span></div>;
  return <div className={`project-thumb hope-thumb${large ? ' large-artwork' : ''}`} aria-hidden="true"><div className="hope-sidebar"><strong>◈ HOPELENS</strong><span>⌂ Home</span><span>▤ Journal</span><span>◉ Insights</span><span>▣ Resources</span></div><div className="hope-content"><strong>Good evening.</strong><p>A space to reflect, track and take care of your mental well-being.</p><div className="hope-landscape" /></div></div>;
}

export default function ProjectCard({ project, variant = 'catalogue' }: { project: Project; variant?: 'featured' | 'catalogue' }) {
  return <article className={variant === 'featured' ? 'featured-card' : 'catalogue-card'}><Link href={`/projects/${project.slug}`} aria-label={`View ${project.title}`}><ProjectArtwork type={project.artwork} /></Link><span className={`status ${project.status}`}>{project.status === 'ongoing' ? 'IN PROGRESS' : 'COMPLETED'}</span><h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2><p>{project.tagline}</p><div className="tags">{project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div></article>;
}
