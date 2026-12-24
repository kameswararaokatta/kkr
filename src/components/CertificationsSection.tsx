import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BadgeCheck, Download, ExternalLink, Eye, X } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolio';
import { Reveal, SectionLabel } from './MotionPrimitives';

export function CertificationsSection() {
  const [viewing, setViewing] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!viewing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewing(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [viewing]);

  return (
    <section
      id="certifications"
      className="border-t py-24 sm:py-32"
      style={{ borderColor: 'var(--line)' }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="05" label="Verified Credential" />
          <h2 className="font-display mt-5 text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] font-extrabold tracking-[-0.035em]">
            Certifications
          </h2>
        </Reveal>

        <div className="mt-12 space-y-8">
          {CERTIFICATIONS.map((cert) => (
            <Reveal key={cert.id} delay={0.06}>
              <div
                className="overflow-hidden rounded-[24px] border"
                style={{
                  borderColor: 'var(--line-strong)',
                  backgroundColor: 'var(--bg-subtle)',
                }}
              >
                <div className="grid lg:grid-cols-12">
                  {/* Left: Editorial credential plaque */}
                  <div
                    className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7"
                    style={{ backgroundColor: 'var(--bg)' }}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[11px] font-semibold"
                          style={{
                            backgroundColor: 'var(--accent-tint)',
                            color: 'var(--accent-text)',
                          }}
                        >
                          <BadgeCheck className="h-3.5 w-3.5" />
                          {cert.issuer} · {cert.badge}
                        </span>
                        <span
                          className="font-mono-tech text-xs"
                          style={{ color: 'var(--fg-muted)' }}
                        >
                          {cert.duration}
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-2xl leading-[1.16] font-extrabold tracking-[-0.03em] sm:text-3xl">
                        {cert.course}
                      </h3>

                      <p
                        className="mt-2.5 text-sm font-medium"
                        style={{ color: 'var(--fg-secondary)' }}
                      >
                        {cert.partnerInstitute}
                      </p>

                      {/* Metadata ledger */}
                      <dl
                        className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-6 sm:grid-cols-3"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        <div>
                          <dt
                            className="font-mono-tech text-[10.5px] uppercase tracking-wider"
                            style={{ color: 'var(--fg-muted)' }}
                          >
                            Certificate ID
                          </dt>
                          <dd className="font-mono-tech mt-1 break-all text-xs font-semibold">
                            {cert.certificateId}
                          </dd>
                        </div>
                        <div>
                          <dt
                            className="font-mono-tech text-[10.5px] uppercase tracking-wider"
                            style={{ color: 'var(--fg-muted)' }}
                          >
                            Certified Cohort
                          </dt>
                          <dd className="font-mono-tech mt-1 text-xs font-semibold tabular-nums">
                            {cert.candidatesCertified} candidates
                          </dd>
                        </div>
                        <div>
                          <dt
                            className="font-mono-tech text-[10.5px] uppercase tracking-wider"
                            style={{ color: 'var(--fg-muted)' }}
                          >
                            Credits
                          </dt>
                          <dd className="font-mono-tech mt-1 text-xs font-semibold">
                            {cert.creditsRecommended} recommended
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setViewing(cert)}
                        className="btn-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Certificate
                      </button>
                      <a
                        href={cert.pdfPath}
                        download="NPTEL-Privacy-and-Security-Certificate.pdf"
                        className="btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download PDF
                      </a>
                    </div>
                  </div>

                  {/* Right: High-contrast score panel */}
                  <div
                    className="flex flex-col justify-between border-t p-8 sm:p-10 lg:col-span-5 lg:border-t-0 lg:border-l"
                    style={{
                      borderColor: 'var(--line)',
                      backgroundColor: 'var(--bg-inverse)',
                      color: 'var(--fg-inverse)',
                    }}
                  >
                    <div>
                      <p
                        className="font-mono-tech text-[11px] uppercase tracking-[0.2em]"
                        style={{ color: 'var(--fg-inverse-muted)' }}
                      >
                        Consolidated Score
                      </p>
                      <div className="mt-3 flex items-baseline gap-1.5">
                        <span className="font-display text-6xl font-extrabold tracking-tight tabular-nums">
                          {cert.scorePercent}
                        </span>
                        <span
                          className="font-display text-xl font-semibold"
                          style={{ color: 'var(--accent)' }}
                        >
                          / 100
                        </span>
                      </div>

                      {/* Precision score bar */}
                      <div
                        className="mt-5 h-1.5 w-full overflow-hidden rounded-full"
                        style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${cert.scorePercent}%` }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                      </div>
                    </div>

                    <div
                      className="mt-8 space-y-3 border-t pt-6 text-xs"
                      style={{ borderColor: 'var(--line-inverse)' }}
                    >
                      <div className="flex items-center justify-between">
                        <span style={{ color: 'var(--fg-inverse-muted)' }}>
                          Online Assignments
                        </span>
                        <span className="font-mono-tech font-semibold tabular-nums">
                          {cert.assignmentsScore}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span style={{ color: 'var(--fg-inverse-muted)' }}>
                          Proctored Exam
                        </span>
                        <span className="font-mono-tech font-semibold tabular-nums">
                          {cert.examScore}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Inline PDF Certificate Viewer Modal */}
      <AnimatePresence>
        {viewing && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${viewing.course} certificate`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setViewing(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            style={{ backgroundColor: 'rgba(8, 16, 20, 0.78)', backdropFilter: 'blur(10px)' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[22px] border shadow-2xl"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--line-strong)',
              }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4"
                style={{ borderColor: 'var(--line)' }}
              >
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold">{viewing.course}</p>
                  <p className="font-mono-tech text-[11px]" style={{ color: 'var(--fg-muted)' }}>
                    {viewing.issuer} · {viewing.certificateId}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={viewing.pdfPath}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Tab
                  </a>
                  <a
                    href={viewing.pdfPath}
                    download="NPTEL-Privacy-and-Security-Certificate.pdf"
                    className="btn-primary inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewing(null)}
                    aria-label="Close certificate viewer"
                    className="inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full border"
                    style={{ borderColor: 'var(--line-strong)', color: 'var(--fg)' }}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-neutral-100 dark:bg-neutral-900">
                <iframe
                  title={`${viewing.course} e-Certificate`}
                  src={`${viewing.pdfPath}#toolbar=0&navpanes=0&view=FitH`}
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
