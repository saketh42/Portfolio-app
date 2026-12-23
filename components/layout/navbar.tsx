'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [['/about', 'About'], ['/projects', 'Projects'], ['/experiments', 'Experiments']] as const;

export default function Navbar() {
  const pathname = usePathname();
  return <header className="site-header"><Link className="wordmark" href="/">SAKETH<span> / DEV</span></Link><nav aria-label="Main navigation" className="desktop-nav">{links.map(([href, label]) => <Link key={href} href={href} aria-current={pathname.startsWith(href) ? 'page' : undefined}>{label}</Link>)}</nav><Link className="contact-link" href="/contact">Contact <span aria-hidden="true">↗</span></Link><details className="mobile-nav"><summary aria-label="Open navigation">Menu</summary><nav aria-label="Mobile navigation">{[['/', 'Home'], ...links, ['/contact', 'Contact']].map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}</nav></details></header>;
}
