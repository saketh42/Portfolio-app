import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Experiments' };

export default function Experiments() {
  return <><header className="page-intro"><span className="eyebrow">Index / 02</span><h1 className="page-title">Experiments</h1><p className="body-copy">A home for prototypes and exploratory work.</p></header><section className="content-section"><p>No separate experiments have been verified in the repository yet. HopeLens is listed as an experimental prototype in the <Link className="arrow-link" href="/projects/hopelens">project catalogue ↗</Link>.</p></section></>;
}
