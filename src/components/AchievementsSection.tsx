import { ACHIEVEMENTS } from '../data/portfolio';
import { Reveal, SectionLabel } from './MotionPrimitives';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-t py-24 sm:py-32"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="06" label="Recognition" />
          <h2 className="font-display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
            Achievements
          </h2>
        </Reveal>

        <div className="mt-14 divide-y border-y" style={{ borderColor: 'var(--line)' }}>
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04} y={10}>
              <div className="group flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center sm:py-7">
                <div className="flex items-baseline gap-5">
                  <span
                    className="font-mono-tech text-xs font-semibold tabular-nums"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {item.index}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs" style={{ color: 'var(--fg-muted)' }}>
                      {item.context}
                    </p>
                  </div>
                </div>

                <span
                  className="ml-9 inline-flex w-fit shrink-0 items-center rounded-full px-3.5 py-1 font-mono-tech text-[11px] font-semibold sm:ml-0"
                  style={{
                    backgroundColor: item.highlight ? 'var(--accent)' : 'transparent',
                    border: item.highlight ? '1px solid transparent' : '1px solid var(--line-strong)',
                    color: item.highlight ? 'var(--accent-ink)' : 'var(--fg-secondary)',
                  }}
                >
                  {item.rank}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
