import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Writing' };

export default function Writing() {
  return <><header className="page-intro"><span className="eyebrow">/ &nbsp; WRITING</span><h1 className="page-title">Research and writing.</h1><p className="body-copy">Papers and ideas from work in software, data and AI.</p></header><section className="writing-empty"><span className="eyebrow">01 / PAPER</span><div><h2><Link href="/writing/stanomalynet">STAnomalyNet</Link></h2><p>Spatio-temporal traffic anomaly detection with ConvLSTM.</p><p className="mono">IEEE IATMSI · 2026</p></div><aside><span className="eyebrow">RESEARCH</span><p>Learning normal traffic patterns to identify anomalous events in video.</p></aside></section></>;
}
