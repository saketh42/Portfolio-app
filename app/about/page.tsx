import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'About' };

const approach = [
  ['Start with the problem', 'Understand the context before choosing a tool or framework.'],
  ['Build to learn', 'I learn best by making things, testing assumptions and iterating.'],
  ['Stay curious', 'I enjoy exploring unfamiliar areas and connecting ideas across disciplines.'],
];

export default function About() {
  return <><header className="page-intro"><span className="eyebrow">/ &nbsp; A LITTLE ABOUT ME</span><h1 className="page-title">Curious by default.</h1><p className="body-copy">I’m interested in how software, data and AI come together to solve practical problems.</p></header><section className="about-lead"><div><span className="eyebrow">THE SHORT VERSION</span><h2>I like understanding how things work, then building something useful from that understanding.</h2></div><aside className="profile-panel"><span className="eyebrow">CURRENTLY BASED</span><strong>Auckland, New Zealand</strong><p>Software &nbsp;/&nbsp; Data &nbsp;/&nbsp; AI</p></aside></section><section className="approach"><span className="eyebrow">HOW I APPROACH BUILDING</span>{approach.map(([title, description], index) => <article className="approach-row" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</section><section className="outside-work"><span className="eyebrow">OUTSIDE OF CODE</span><p>Games, anime, manga, cooking—and the occasional rabbit hole.</p></section><section className="legacy-content"><span className="eyebrow">BACKGROUND</span><h2>Education &amp; credentials</h2><p>Bachelor of Science in Computer Science · Amrita Vishwa Vidyapeetham · 2022–present</p><p>High School · Chinmaya Vidyalaya · 2020–2022</p><p>Career Essentials in Software Development · LinkedIn and Microsoft · 2024 · <a href="https://www.linkedin.com/learning/certificates/15e65075ac6b83349b84591591efb5d8afa95580010e892773e3c073bea4b11e?trk=share_certificate" target="_blank" rel="noreferrer">View credential ↗</a></p><p>AI Fundamentals certificate · DataCamp · 2022 · <a href="https://www.datacamp.com/skill-verification/AIF0023082677649" target="_blank" rel="noreferrer">View credential ↗</a></p><Link className="section-link" href="/Main.pdf" download>RESUME ↗</Link></section></>;
}
