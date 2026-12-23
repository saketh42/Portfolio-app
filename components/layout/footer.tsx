import Link from 'next/link';

export default function Footer() {
  return <footer className="site-footer"><span>© {new Date().getFullYear()} Saketh Pai</span><span>Computer science · Full-stack · AI/ML</span><Link href="mailto:sakethspai04@gmail.com">Email ↗</Link></footer>;
}
