'use client';

import { useState } from 'react';
import { getAllProjects } from '@/lib/projects';
import ProjectCard from '@/components/projects/project-card';

const filters = ['All work', 'Software', 'AI / Data', 'Experiments'] as const;

export default function ProjectGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All work');
  const projects = getAllProjects().filter((project) => filter === 'All work' || project.category === filter);
  return <><div className="filter-bar"><span>FILTER BY</span>{filters.map((item) => <button className="filter-button" key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="catalogue-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div><p className="more-work">More projects and technical explorations will appear here as they take shape.</p></>;
}
