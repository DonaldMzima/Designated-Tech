import Link from 'next/link';
export const metadata = { title: 'Page not found', robots: { index: false, follow: true } };
export default function NotFound() {
  return <section><div className="wrap"><div className="eyebrow">404 · Page not found</div><h1>Let’s get you connected.</h1><p>This page could not be found. Explore our services or contact Designated Tech for assistance.</p><div className="actions"><Link className="btn" href="/">Return home</Link><Link className="btn outline" href="/contact">Contact us</Link></div></div></section>;
}
