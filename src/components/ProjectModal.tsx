import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Check, UserCheck, X } from 'lucide-react';
import { PROFILE, type ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: 'rgba(8, 16, 20, 0.7)', backdropFilter: 'blur(10px)' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border shadow-2xl"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--line-strong)',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-transform hover:scale-105"
              style={{
                backgroundColor: 'rgba(255,255,255,0.9)',
                borderColor: 'rgba(17,33,30,0.14)',
                color: '#11211e',
              }}
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className="relative aspect-[16/9] w-full overflow-hidden border-b"
              style={{ borderColor: 'var(--line)', backgroundColor: 'var(--media-bg)' }}
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover dark:brightness-90"
              />
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="font-mono-tech text-xs font-semibold"
                  style={{ color: 'var(--accent-text)' }}
                >
                  {project.code}
                </span>
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono-tech text-[11px]"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--fg-secondary)' }}
                >
                  {project.status}
                </span>
                {project.metricBadge && (
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold"
                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                  >
                    {project.metricBadge}
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="font-display mt-4 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl"
              >
                {project.title}
              </h3>

              <div
                className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-tech text-xs"
                style={{ color: 'var(--fg-muted)' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5" style={{ color: 'var(--accent-text)' }} />
                  {project.role}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent-text)' }} />
                  {project.date}
                </span>
              </div>

              <p
                className="mt-6 text-[15px] leading-[1.72]"
                style={{ color: 'var(--fg-secondary)' }}
              >
                {project.summary}
              </p>

              <div
                className="mt-6 divide-y border-y"
                style={{ borderColor: 'var(--line)' }}
              >
                {project.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-3 py-3 text-sm">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-text)' }}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border px-3 py-1 font-mono-tech text-[11px]"
                    style={{
                      borderColor: 'var(--line)',
                      color: 'var(--fg-secondary)',
                      backgroundColor: 'var(--bg-subtle)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                >
                  Visit GitHub Profile
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-ghost cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
