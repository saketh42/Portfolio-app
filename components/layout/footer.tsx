import Link from 'next/link';

export default function Footer() {
  return <footer className="site-footer"><Link className="footer-wordmark" href="/">SAKETH.</Link><p className="footer-note">Building useful things at the intersection of software, data and AI.</p><nav className="footer-links" aria-label="Social links"><Link href="https://github.com/saketh42" target="_blank" rel="noreferrer">GITHUB</Link><Link href="https://linkedin.com/in/saketh-pai" target="_blank" rel="noreferrer">LINKEDIN</Link><Link href="mailto:sakethspai04@gmail.com">EMAIL</Link></nav></footer>;
}
