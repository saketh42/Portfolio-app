import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = { title: { default: 'Saketh Pai — Developer', template: '%s — Saketh Pai' }, description: 'Portfolio of Saketh Pai, a computer science student interested in full-stack development and AI/ML.', openGraph: { title: 'Saketh Pai — Developer', description: 'Projects and notes from Saketh Pai, a computer science student interested in full-stack development and AI/ML.', type: 'website' } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider><Navbar /><main className="page-shell">{children}</main><Footer /></ThemeProvider></body></html>;
}
