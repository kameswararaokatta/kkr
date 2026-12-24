import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const VIEWPORT = { once: true, amount: 'some' as const };

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{
        duration: 0.62,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

interface SectionLabelProps {
  index: string;
  label: string;
}

export function SectionLabel({ index, label }: SectionLabelProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <span
        className="font-mono-tech text-[11px] font-semibold tracking-wider"
        style={{ color: 'var(--accent-text)' }}
      >
        {index}
      </span>
      <span
        aria-hidden="true"
        className="h-px w-6"
        style={{ backgroundColor: 'var(--line-strong)' }}
      />
      <span
        className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em]"
        style={{ color: 'var(--fg-muted)' }}
      >
        {label}
      </span>
    </div>
  );
}
