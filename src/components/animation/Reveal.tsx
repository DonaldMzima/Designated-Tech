"use client";
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
export default function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduced = useReducedMotion();
  return <motion.div initial={false} whileInView={reduced ? {} : { y: [12, 0] }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: .45, delay, ease: 'easeOut' }}>{children}</motion.div>;
}
