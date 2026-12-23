import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Writing' };

export default function Writing() {
  return <><header className="page-intro"><span className="eyebrow">/ &nbsp; WRITING</span><h1 className="page-title">Notes from the work.</h1><p className="body-copy">Ideas and lessons from building software, data and AI projects.</p></header><section className="writing-empty"><span className="eyebrow">01 / NOTES</span><div><h2>No public writing yet.</h2><p>I’ll share a note when there’s something useful to say.</p></div><aside><span className="eyebrow">A NOTE TO SELF</span><p>Write from what you’ve made, learned and tried.</p></aside></section></>;
}
