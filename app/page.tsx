import Link from 'next/link';
import { getFeaturedProjects } from '@/lib/projects';
import ProjectCard from '@/components/projects/project-card';

export default function Home() {
  return <>
    <section className="home-hero"><div><p className="hero-kicker">SOFTWARE&nbsp; / &nbsp;DATA&nbsp; / &nbsp;AI</p><h1 className="hero-title">I build software<br />that solves<br />real problems<span>.</span></h1></div><div className="hero-aside"><p className="hero-location">⌖ &nbsp; Auckland, NZ</p><p className="body-copy">Master’s student and software developer interested in the intersection of software, data and AI. I design, build and experiment with systems that are useful, reliable and fun to work on.</p><div className="actions"><Link className="button-link primary" href="/projects">Explore projects ↗</Link><Link className="button-link secondary" href="/about">About me</Link></div></div></section>
    <section className="selected-work"><div className="section-heading"><h2>SELECTED PROJECTS</h2><Link className="section-link" href="/projects">VIEW ALL PROJECTS ↗</Link></div><div className="featured-grid">{getFeaturedProjects().map((project) => <ProjectCard key={project.slug} project={project} variant="featured" />)}</div></section>
    <section className="explore-grid"><div><div className="section-heading"><h2>CURRENTLY EXPLORING</h2></div><ul className="explore-list"><li>Data engineering — building reliable data pipelines and working with tools like Azure and Snowflake.</li><li>Reinforcement learning — learning and experimenting with RL in simulation environments.</li><li>AI systems — building practical, data-driven AI features and tools.</li><li>Open source — contributing, learning from real codebases and collaborating with the community.</li></ul></div><div className="personal-note"><div className="section-heading"><h2>A LITTLE MORE</h2></div><p>Outside of code, you’ll find me playing games, watching anime, reading manga and cooking.</p></div></section>
    <section className="home-footer-cta"><span className="footer-arrow" aria-hidden="true">→</span><h2>Let’s build something.</h2><p>Whether it’s a project, an idea or just a chat about tech, I’m always up for an interesting conversation.</p></section>
  </>;
}
