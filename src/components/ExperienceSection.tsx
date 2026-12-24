import { EXPERIENCE } from '../data/portfolio';
import { Reveal, SectionLabel } from './MotionPrimitives';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t py-24 sm:py-32"
      style={{ borderColor: 'var(--line)' }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="03" label="Experience" />
          <h2 className="font-display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
            Work &amp; Internships
          </h2>
        </Reveal>

        <div className="mt-14 divide-y border-y" style={{ borderColor: 'var(--line)' }}>
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05} y={14}>
              <div className="grid gap-4 py-8 sm:py-10 md:grid-cols-12 md:gap-8">
                {/* Date & location column */}
                <div className="md:col-span-4">
                  <p
                    className="font-mono-tech text-xs font-semibold tabular-nums"
                    style={{ color: 'var(--fg)' }}
                  >
                    {item.period}
                  </p>
                  {item.location && (
                    <p
                      className="mt-1 font-mono-tech text-xs"
                      style={{ color: 'var(--fg-muted)' }}
                    >
                      {item.location}
                    </p>
                  )}
                </div>

                {/* Role & summary column */}
                <div className="md:col-span-8">
                  <h3 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {item.role}
                  </h3>
                  <p
                    className="mt-1 text-sm font-semibold"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {item.organization}
                  </p>
                  <p
                    className="mt-3 text-[15px] leading-relaxed"
                    style={{ color: 'var(--fg-secondary)' }}
                  >
                    {item.focus}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="inline-flex items-center gap-2 text-xs"
                        style={{ color: 'var(--fg-muted)' }}
                      >
                        <span
                          className="h-1 w-1 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
