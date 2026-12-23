import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return <section className="contact-layout"><div><span className="eyebrow">/ &nbsp; GET IN TOUCH</span><h1 className="contact-heading">Have a good problem to solve?</h1><p className="contact-intro">I’m open to interesting projects, collaborations and conversations around software, data and AI.</p><div className="actions"><a className="button-link primary" href="mailto:sakethspai04@gmail.com">Say hello ↗</a></div></div><aside className="contact-list"><h2>FIND ME HERE</h2><article className="contact-item"><span className="channel-label">EMAIL</span><a href="mailto:sakethspai04@gmail.com">sakethspai04@gmail.com</a></article><article className="contact-item"><span className="channel-label">GITHUB</span><a href="https://github.com/saketh42" target="_blank" rel="noreferrer">github.com/saketh42</a></article><article className="contact-item"><span className="channel-label">LINKEDIN</span><a href="https://linkedin.com/in/saketh-pai" target="_blank" rel="noreferrer">linkedin.com/in/saketh-pai</a></article><p className="mono">Based in Auckland, New Zealand.</p></aside><h2 className="contact-closing">No complicated forms. Just a direct conversation.</h2></section>;
}
