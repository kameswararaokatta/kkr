import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal, SectionLabel } from './MotionPrimitives';

export function SkillsSection() {
  const [selected, setSelected] = useState<string>('all');

  const visibleGroups =
    selected === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selected);

  return (
    <section
      id="skills"
      className="border-t py-24 sm:py-32"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="04" label="Capabilities" />
            <h2 className="font-display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
              Skills &amp; Tools
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelected('all')}
              className="cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all"
              style={{
                backgroundColor: selected === 'all' ? 'var(--fg)' : 'transparent',
                borderColor: selected === 'all' ? 'var(--fg)' : 'var(--line-strong)',
                color: selected === 'all' ? 'var(--bg)' : 'var(--fg-secondary)',
              }}
            >
              All
            </button>
            {SKILL_GROUPS.map((group) => {
              const active = selected === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelected(group.id)}
                  className="cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all"
                  style={{
                    backgroundColor: active ? 'var(--fg)' : 'transparent',
                    borderColor: active ? 'var(--fg)' : 'var(--line-strong)',
                    color: active ? 'var(--bg)' : 'var(--fg-secondary)',
                  }}
                >
                  {group.category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-14 divide-y border-y" style={{ borderColor: 'var(--line)' }}>
          {visibleGroups.map((group) => (
            <motion.div
              layout
              key={group.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-5 py-7 sm:py-8 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="flex items-baseline gap-4 md:col-span-4">
                <span
                  className="font-mono-tech text-xs font-semibold tabular-nums"
                  style={{ color: 'var(--accent-text)' }}
                >
                  {group.index}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {group.category}
                  </h3>
                  <p className="mt-0.5 text-xs" style={{ color: 'var(--fg-muted)' }}>
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pl-8 md:col-span-8 md:pl-0">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border px-4 py-2 font-mono-tech text-xs font-medium transition-colors duration-200 hover:border-[var(--accent)]"
                    style={{
                      backgroundColor: 'var(--bg)',
                      borderColor: 'var(--line-strong)',
                      color: 'var(--fg)',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
