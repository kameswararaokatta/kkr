export function CircuitBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Ultra-subtle architectural grid fading gracefully downward */}
      <div className="arch-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_75%)]" />

      {/* Whisper-soft top ambient light */}
      <div
        className="absolute -top-48 right-[8%] h-[520px] w-[520px] rounded-full opacity-25 blur-[130px] dark:opacity-20"
        style={{ background: 'var(--accent)' }}
      />
    </div>
  );
}
