'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';

const links = [['/', 'Home'], ['/projects', 'Projects'], ['/experiments', 'Experiments'], ['/writing', 'Writing'], ['/about', 'About'], ['/contact', 'Contact']] as const;

export default function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  return <header className="site-header"><Link className="wordmark" href="/" aria-label="Saketh, home">SAKETH<span className="wordmark-dot">.</span></Link><nav aria-label="Main navigation" className="desktop-nav">{links.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}</nav>{pathname === '/' && <button className="theme-toggle" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}>{resolvedTheme === 'dark' ? '☾' : '☼'}</button>}<Link className="resume-link" href="/Main.pdf" download>Resume ↗</Link><details className="mobile-nav"><summary aria-label="Open navigation">Menu</summary><nav aria-label="Mobile navigation">{links.map(([href, label]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}</nav></details></header>;
}
