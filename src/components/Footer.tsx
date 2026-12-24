import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer
      className="border-t py-8"
      style={{
        backgroundColor: 'var(--bg-inverse)',
        borderColor: 'var(--line-inverse)',
        color: 'var(--fg-inverse-muted)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs sm:flex-row sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()}{' '}
          <span className="font-medium text-white">{PROFILE.name}</span> · {PROFILE.location}
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider transition-colors hover:text-white"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
        </a>
      </div>
    </footer>
  );
}
