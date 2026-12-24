import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [hasPdf, setHasPdf] = useState(false);

  useEffect(() => {
    if (!open) return;

    fetch(PROFILE.resumePath, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        setHasPdf(res.ok && contentType.includes('pdf'));
      })
      .catch(() => setHasPdf(false));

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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: 'rgba(8, 16, 20, 0.72)', backdropFilter: 'blur(10px)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[22px] border shadow-2xl"
            style={{
              backgroundColor: 'var(--bg)',
              borderColor: 'var(--line-strong)',
            }}
          >
            <div
              className="no-print flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4"
              style={{ borderColor: 'var(--line)', backgroundColor: 'var(--bg-subtle)' }}
            >
              <div>
                <h3 className="font-display text-sm font-bold">Resume Summary</h3>
                <p className="text-xs" style={{ color: 'var(--fg-muted)' }}>
                  {hasPdf
                    ? 'Download the PDF or print directly.'
                    : 'Print / Save as PDF directly, or place your PDF at public/resume.pdf.'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {hasPdf && (
                  <a
                    href={PROFILE.resumePath}
                    download
                    className="btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold ${
                    hasPdf ? 'btn-ghost' : 'btn-primary'
                  }`}
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full border"
                  style={{ borderColor: 'var(--line-strong)', color: 'var(--fg)' }}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div id="printable-resume" className="overflow-y-auto p-6 text-sm sm:p-9">
              <div className="border-b pb-5" style={{ borderColor: 'var(--line)' }}>
                <h2 className="font-display text-2xl font-extrabold tracking-tight">
                  {PROFILE.name}
                </h2>
                <p className="mt-1 font-semibold" style={{ color: 'var(--accent-text)' }}>
                  {PROFILE.title}
                </p>
                <p className="mt-2 text-xs" style={{ color: 'var(--fg-secondary)' }}>
                  {PROFILE.location} · {PROFILE.email} · {PROFILE.github}
                </p>
                <p className="mt-3 text-xs leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                  {PROFILE.about}
                </p>
              </div>

              <div className="mt-5">
                <h4 className="font-mono-tech text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent-text)' }}>
                  Projects
                </h4>
                <div className="mt-2.5 space-y-2.5">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <p className="font-semibold">
                        {project.title}{' '}
                        <span className="text-xs font-normal" style={{ color: 'var(--fg-muted)' }}>
                          ({project.date}) — {project.role}
                        </span>
                      </p>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--fg-secondary)' }}>
                        {project.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h4 className="font-mono-tech text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent-text)' }}>
                  Experience
                </h4>
                <div className="mt-2.5 space-y-2">
                  {EXPERIENCE.map((item) => (
                    <div key={item.id}>
                      <p className="font-semibold">
                        {item.role} — {item.organization}{' '}
                        <span className="text-xs font-normal" style={{ color: 'var(--fg-muted)' }}>
                          ({item.period})
                        </span>
                      </p>
                      <p className="text-xs" style={{ color: 'var(--fg-secondary)' }}>
                        {item.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h4 className="font-mono-tech text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent-text)' }}>
                  Certifications
                </h4>
                <div className="mt-2 space-y-1.5 text-xs" style={{ color: 'var(--fg-secondary)' }}>
                  {CERTIFICATIONS.map((c) => (
                    <p key={c.id}>
                      <strong style={{ color: 'var(--fg)' }}>{c.course}</strong> — {c.issuer} ({c.badge}), {c.duration}, Score: {c.score}, ID: {c.certificateId}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h4 className="font-mono-tech text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent-text)' }}>
                  Skills
                </h4>
                <div className="mt-2 space-y-1 text-xs" style={{ color: 'var(--fg-secondary)' }}>
                  {SKILL_GROUPS.map((group) => (
                    <p key={group.id}>
                      <strong style={{ color: 'var(--fg)' }}>{group.category}:</strong>{' '}
                      {group.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono-tech text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent-text)' }}>
                    Achievements
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs" style={{ color: 'var(--fg-secondary)' }}>
                    {ACHIEVEMENTS.map((a) => (
                      <li key={a.id}>
                        • {a.rank}, {a.title}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono-tech text-[11px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent-text)' }}>
                    Education
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs" style={{ color: 'var(--fg-secondary)' }}>
                    {EDUCATION.map((e) => (
                      <li key={e.id}>
                        • {e.degree} — {e.institution} ({e.year}, {e.scoreLabel} {e.scoreValue})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
