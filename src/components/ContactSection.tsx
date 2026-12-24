import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
  };

  const fieldStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: 'var(--line-inverse)',
    color: 'var(--fg-inverse)',
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32"
      style={{
        backgroundColor: 'var(--bg-inverse)',
        color: 'var(--fg-inverse)',
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-3">
              <span
                className="font-mono-tech text-[11px] font-semibold tracking-wider"
                style={{ color: 'var(--accent)' }}
              >
                08
              </span>
              <span
                aria-hidden="true"
                className="h-px w-6"
                style={{ backgroundColor: 'var(--line-inverse)' }}
              />
              <span
                className="font-mono-tech text-[11px] uppercase tracking-[0.2em]"
                style={{ color: 'var(--fg-inverse-muted)' }}
              >
                Contact
              </span>
            </div>

            <h2 className="font-display mt-5 text-[clamp(2.2rem,4vw,3.3rem)] leading-[1.06] font-extrabold tracking-[-0.035em]">
              Let&apos;s Build Something Intelligent.
            </h2>

            <p
              className="mt-5 text-[15px] leading-relaxed"
              style={{ color: 'var(--fg-inverse-muted)' }}
            >
              Open to IoT development, embedded systems projects, internships, and engineering
              collaborations.
            </p>

            <div
              className="mt-10 divide-y border-y text-sm"
              style={{ borderColor: 'var(--line-inverse)' }}
            >
              <div className="flex items-center justify-between gap-3 py-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="truncate font-medium transition-colors hover:text-[var(--accent)]"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--line-inverse)', color: 'var(--fg-inverse-muted)' }}
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between py-4 font-medium transition-colors hover:text-[var(--accent)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between py-4 font-medium transition-colors hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div
                className="flex items-center gap-2 py-4 font-mono-tech text-xs"
                style={{ color: 'var(--fg-inverse-muted)' }}
              >
                <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                {PROFILE.location}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[24px] border p-7 sm:p-9"
              style={{
                backgroundColor: 'var(--bg-inverse-soft)',
                borderColor: 'var(--line-inverse)',
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono-tech text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--fg-inverse-muted)' }}
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none placeholder:text-white/30 focus:border-[var(--accent)]"
                    style={fieldStyle}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono-tech text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--fg-inverse-muted)' }}
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none placeholder:text-white/30 focus:border-[var(--accent)]"
                    style={fieldStyle}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--fg-inverse-muted)' }}
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Project, role, or collaboration"
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none placeholder:text-white/30 focus:border-[var(--accent)]"
                  style={fieldStyle}
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono-tech text-[11px] uppercase tracking-wider"
                  style={{ color: 'var(--fg-inverse-muted)' }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Write your message..."
                  className="w-full resize-y rounded-xl border px-4 py-3 text-sm outline-none placeholder:text-white/30 focus:border-[var(--accent)]"
                  style={fieldStyle}
                />
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="btn-accent inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>

                {submitted && (
                  <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                    Opening your email client to send to {PROFILE.email}.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
