import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { Reveal, SectionLabel } from './MotionPrimitives';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="border-t py-24 sm:py-32"
      style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <SectionLabel index="02" label="Selected Work" />
            <h2 className="font-display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-xs text-sm" style={{ color: 'var(--fg-secondary)' }}>
            Four IoT, embedded safety, and real-time vision systems. Click any project to inspect details.
          </p>
        </Reveal>

        <div className="mt-16 space-y-20 sm:space-y-28">
          {PROJECTS.map((project, idx) => {
            const mediaFirst = idx % 2 === 0;
            return (
              <Reveal key={project.id} delay={0.05}>
                <article
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group grid cursor-pointer items-center gap-8 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Visual studio render */}
                  <div
                    className={`lg:col-span-7 ${mediaFirst ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border"
                      style={{
                        borderColor: 'var(--line)',
                        backgroundColor: 'var(--media-bg)',
                        boxShadow: 'var(--shadow-media)',
                      }}
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] dark:brightness-90 dark:contrast-[1.04]"
                      />
                    </div>
                  </div>

                  {/* Editorial description column */}
                  <div
                    className={`lg:col-span-5 ${mediaFirst ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="font-mono-tech text-xs font-semibold tabular-nums"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {project.index}
                      </span>
                      <span
                        className="h-px w-5"
                        style={{ backgroundColor: 'var(--line-strong)' }}
                      />
                      <span
                        className="font-mono-tech text-[11px] uppercase tracking-wider"
                        style={{ color: 'var(--fg-muted)' }}
                      >
                        {project.date}
                      </span>
                      {project.status === 'Ongoing' && (
                        <span
                          className="rounded-full px-2.5 py-0.5 font-mono-tech text-[10.5px] font-semibold"
                          style={{
                            backgroundColor: 'var(--accent-tint)',
                            color: 'var(--accent-text)',
                          }}
                        >
                          Ongoing
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-4 text-2xl leading-[1.16] font-extrabold tracking-[-0.03em] sm:text-[1.9rem]">
                      {project.title}
                    </h3>

                    <p
                      className="mt-2 font-mono-tech text-xs font-medium"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      {project.role}
                    </p>

                    <p
                      className="mt-4 text-[15px] leading-[1.7] sm:text-base"
                      style={{ color: 'var(--fg-secondary)' }}
                    >
                      {project.summary}
                    </p>

                    {project.metricBadge && (
                      <div className="mt-5">
                        <span
                          className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono-tech text-xs font-semibold"
                          style={{
                            backgroundColor: 'var(--fg)',
                            color: 'var(--bg)',
                          }}
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: 'var(--accent)' }}
                          />
                          {project.metricBadge}
                        </span>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tech text-[11px]"
                          style={{ color: 'var(--fg-muted)' }}
                        >
                          #{tag.replace(/\s+/g, '')}
                        </span>
                      ))}
                    </div>

                    <div
                      className="mt-7 inline-flex items-center gap-1.5 border-b pb-1 text-sm font-semibold transition-colors group-hover:border-[var(--accent)]"
                      style={{ borderColor: 'var(--line-strong)' }}
                    >
                      Inspect Project
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
