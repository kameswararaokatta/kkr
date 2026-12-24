import { PROFILE } from '../data/portfolio';
import { Reveal, SectionLabel } from './MotionPrimitives';

const SIGNAL_PIPELINE = [
  { num: '01', stage: 'Sensing & Hardware', tools: 'Arduino · ESP32 · ESP8266 · sensors' },
  { num: '02', stage: 'Communication', tools: 'UART · SPI · I2C · MQTT · GSM' },
  { num: '03', stage: 'Data & Cloud', tools: 'Firebase · MySQL · SQL' },
  { num: '04', stage: 'Dashboards', tools: 'HTML · CSS · Tableau' },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <SectionLabel index="01" label="About" />
            <h2 className="font-display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
              {PROFILE.aboutHeading}
            </h2>
            <p
              className="mt-6 max-w-lg text-base leading-[1.78] sm:text-[17.5px]"
              style={{ color: 'var(--fg-secondary)' }}
            >
              {PROFILE.about}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 lg:pt-9">
            <p
              className="font-mono-tech mb-4 text-[11px] font-medium uppercase tracking-[0.2em]"
              style={{ color: 'var(--fg-muted)' }}
            >
              End-to-End Architecture
            </p>
            <div className="divide-y border-y" style={{ borderColor: 'var(--line)' }}>
              {SIGNAL_PIPELINE.map((item) => (
                <div
                  key={item.num}
                  className="group flex flex-col justify-between gap-1.5 py-5 transition-colors sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="font-mono-tech text-xs font-semibold tabular-nums"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      {item.num}
                    </span>
                    <span className="font-display text-base font-bold tracking-tight">
                      {item.stage}
                    </span>
                  </div>
                  <span
                    className="font-mono-tech pl-8 text-xs sm:pl-0 sm:text-right"
                    style={{ color: 'var(--fg-muted)' }}
                  >
                    {item.tools}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
