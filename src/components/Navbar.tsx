import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [active, setActive] = useState<string>('#home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.href.slice(1))).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'nav-blur' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[72px] sm:px-8"
      >
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg font-display text-xs font-extrabold tracking-tight"
            style={{
              backgroundColor: 'var(--fg)',
              color: 'var(--bg)',
            }}
          >
            {PROFILE.monogram}
          </span>
          <span className="font-display text-sm font-bold tracking-tight">
            {PROFILE.shortName}
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative px-3 py-1.5 text-[13px] font-medium transition-colors"
                  style={{
                    color: isActive ? 'var(--fg)' : 'var(--fg-secondary)',
                  }}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-dot"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-x-3 -bottom-1 h-[1.5px] rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark navy theme' : 'Switch to light mint theme'}
            title={theme === 'light' ? 'Dark Navy / Cyan mode' : 'Light Mint mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors hover:border-[var(--fg)]"
            style={{
              borderColor: 'var(--line-strong)',
              color: 'var(--fg)',
            }}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border lg:hidden"
            style={{
              borderColor: 'var(--line-strong)',
              color: 'var(--fg)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="nav-blur overflow-hidden lg:hidden"
          >
            <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-5 py-4 sm:px-8">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
                      style={{
                        backgroundColor: isActive ? 'var(--accent-tint)' : 'transparent',
                        color: isActive ? 'var(--accent-text)' : 'var(--fg-secondary)',
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
