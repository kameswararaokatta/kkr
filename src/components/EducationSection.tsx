import { EDUCATION } from '../data/portfolio';
import { Reveal, SectionLabel } from './MotionPrimitives';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t py-24 sm:py-32"
      style={{ borderColor: 'var(--line)' }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="07" label="Academic Background" />
          <h2 className="font-display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
            Education
          </h2>
        </Reveal>

        <div
          className="mt-14 grid divide-y border-y lg:grid-cols-3 lg:divide-x lg:divide-y-0"
          style={{ borderColor: 'var(--line)' }}
        >
          {EDUCATION.map((edu, idx) => (
            <Reveal
              key={edu.id}
              delay={idx * 0.06}
              className="flex flex-col justify-between py-8 lg:px-8 lg:py-10 lg:first:pl-0 lg:last:pr-0"
            >
              <div>
                <p
                  className="font-display text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl"
                  style={{ color: 'var(--accent-text)' }}
                >
                  {edu.year}
                </p>
                <h3 className="font-display mt-6 text-xl font-bold tracking-tight">
                  {edu.degree}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--fg-secondary)' }}
                >
                  {edu.institution}
                </p>
              </div>

              <div
                className="mt-8 flex items-baseline justify-between border-t pt-4"
                style={{ borderColor: 'var(--line)' }}
              >
                <span
                  className="font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--fg-muted)' }}
                >
                  {edu.scoreLabel}
                </span>
                <span className="font-display text-lg font-extrabold tabular-nums">
                  {edu.scoreValue}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
