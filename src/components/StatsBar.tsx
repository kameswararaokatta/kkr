import { STATS } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

export function StatsBar() {
  return (
    <section
      aria-label="Portfolio summary"
      className="border-y"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className="grid grid-cols-2 divide-y sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0"
          style={{ borderColor: 'var(--line)' }}
        >
          {STATS.map((stat, idx) => (
            <Reveal
              key={stat.label}
              delay={idx * 0.04}
              y={10}
              className="py-7 pr-4 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <p className="font-display text-3xl font-extrabold tracking-tight tabular-nums sm:text-[2.1rem]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--accent-text)' }}>
                {stat.label}
              </p>
              <p className="mt-0.5 text-[11.5px]" style={{ color: 'var(--fg-muted)' }}>
                {stat.note}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
