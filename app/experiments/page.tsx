import type { Metadata } from 'next';
import Link from 'next/link';
import { experiments } from '@/lib/experiments';

export const metadata: Metadata = { title: 'Experiments' };

export default function Experiments() {
  return <><header className="page-intro"><span className="eyebrow">/ &nbsp; WORK IN PROGRESS</span><h1 className="page-title">The lab.</h1><p className="body-copy">Small bets, technical experiments and ideas I’m testing. Not everything here is finished—and that’s the point.</p></header><section className="experiment-list">{experiments.map((experiment, index) => <article className="experiment-row" key={experiment.title}><span className="experiment-index">0{index + 1}</span><h2>{experiment.href ? <Link href={experiment.href}>{experiment.title}</Link> : experiment.title}</h2><p>{experiment.description}</p><span className="experiment-state">{experiment.status}<small>{experiment.category.toUpperCase()}</small></span></article>)}</section><p className="experiment-note">Experiments evolve. Some become projects; others remain useful lessons.</p></>;
}
