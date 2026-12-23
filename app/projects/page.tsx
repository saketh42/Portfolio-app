import type { Metadata } from 'next';
import ProjectGrid from '@/components/projects/project-grid';

export const metadata: Metadata = { title: 'Projects' };

export default function Projects() {
  return <><header className="page-intro"><span className="eyebrow">/ &nbsp; WORK &amp; EXPERIMENTS</span><h1 className="page-title">Selected work.</h1><p className="body-copy">A collection of things I’ve built, explored and learned from. Each project is a record of a problem, a set of decisions and what came out of it.</p></header><ProjectGrid /></>;
}
