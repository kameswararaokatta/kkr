import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  const enter = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section id="home" className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left editorial typography column */}
        <div className="lg:col-span-7">
          <motion.div {...enter(0.04)} className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[11px] font-medium"
              style={{
                borderColor: 'var(--line-strong)',
                color: 'var(--fg-secondary)',
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
              {PROFILE.title}
            </span>
            <span
              className="inline-flex items-center gap-1 font-mono-tech text-[11px]"
              style={{ color: 'var(--fg-muted)' }}
            >
              <MapPin className="h-3 w-3" />
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.h1
            {...enter(0.1)}
            className="font-display mt-7 text-[clamp(2.6rem,5.4vw,4.55rem)] leading-[1.02] font-extrabold tracking-[-0.042em]"
          >
            Katta Lakshmi
            <br />
            <span style={{ color: 'var(--fg)' }}>Kameswara Rao</span>
          </motion.h1>

          <motion.p
            {...enter(0.18)}
            className="mt-6 max-w-[34rem] text-lg leading-[1.6] font-normal sm:text-[1.22rem]"
            style={{ color: 'var(--fg-secondary)' }}
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div {...enter(0.26)} className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="btn-ghost inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </button>
          </motion.div>

          <motion.div
            {...enter(0.34)}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-6 text-[13px] font-medium"
            style={{ borderColor: 'var(--line)', color: 'var(--fg-secondary)' }}
          >
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--fg)]"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--fg)]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--fg)]"
            >
              {PROFILE.email}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Right studio portrait column */}
        <motion.div
          {...(prefersReduced
            ? {}
            : {
                initial: { opacity: 0, scale: 0.97, y: 18 },
                animate: { opacity: 1, scale: 1, y: 0 },
                transition: { duration: 0.8, delay: 0.14, ease: [0.16, 1, 0.3, 1] },
              })}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-[390px] lg:ml-auto lg:mr-0">
            <div
              className="relative aspect-[4/4.85] w-full overflow-hidden rounded-[28px] border"
              style={{
                borderColor: 'var(--line)',
                backgroundColor: '#dfe4e8',
                boxShadow: 'var(--shadow-portrait)',
              }}
            >
              <img
                src={PROFILE.photoPath}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-top"
              />

              {/* Subtle bottom gradient for clean editorial caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
                style={{
                  background:
                    'linear-gradient(to top, rgba(10, 18, 24, 0.72) 0%, rgba(10, 18, 24, 0.22) 55%, transparent 100%)',
                }}
              />

              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between text-white">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/75">
                    B.Tech ECE (IoT) · 2026
                  </p>
                  <p className="font-display mt-0.5 text-sm font-semibold tracking-tight">
                    {PROFILE.shortName}
                  </p>
                </div>
                <span
                  className="h-2.5 w-2.5 rounded-full ring-4 ring-white/15"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
