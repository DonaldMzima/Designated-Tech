"use client";

import Link from 'next/link';
import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { company, navigation } from '@/data/company';

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  return <>
    <div className="top"><div className="wrap"><span className="tag">IT • Networking • Smart Technology</span><a href={`tel:${company.tel}`}>Call us: {company.phone}</a></div></div>
    <header><div className="wrap nav">
      <Link className="brand" href="/" onClick={() => setOpen(false)}><span className="mark" aria-hidden="true">D</span><span>DESIGNATED<small>TECH</small></span></Link>
      <button ref={toggle} className="menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
      <nav aria-label="Main navigation" id="navigation" className={open ? 'open' : ''} onBlur={e => { if (!e.currentTarget.parentElement?.contains(e.relatedTarget)) setOpen(false); }} onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); } }}>
        {navigation.map(([name, href]) => <Link key={href} href={href} aria-current={pathname === href || (href === '/services' && pathname.startsWith('/services/')) ? 'page' : undefined} onClick={() => setOpen(false)}>{name}</Link>)}
        <Link className="btn" href="/request-quote" onClick={() => setOpen(false)}>Get a quote</Link>
      </nav>
    </div></header>
  </>;
}
