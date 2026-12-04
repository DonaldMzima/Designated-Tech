import { ImageResponse } from 'next/og';
import { company } from '@/data/company';
export const alt = 'Designated Tech — Reliable IT. Connected spaces. Smarter technology.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() {
  return new ImageResponse(<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', height: '100%', background: '#10243b', padding: 80, color: 'white', fontFamily: 'sans-serif' }}><div style={{ fontSize: 26, color: '#7dd5ff', marginBottom: 36 }}>{company.name.toUpperCase()}</div><div style={{ display: 'flex', flexDirection: 'column', fontSize: 66, fontWeight: 700 }}><span>Reliable IT.</span><span>Connected spaces.</span><span>Smarter technology.</span></div></div>, size);
}
