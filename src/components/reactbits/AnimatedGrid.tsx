/** React Bits grid pattern, rebuilt as square hairlines with no glow or blur. */
export function AnimatedGrid({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="grid-lines absolute inset-0" />
      <span className="absolute left-0 top-0 h-12 w-12 border-l border-t border-accent/25" />
      <span className="absolute bottom-0 right-0 h-12 w-12 border-b border-r border-accent/25" />
    </div>
  );
}
