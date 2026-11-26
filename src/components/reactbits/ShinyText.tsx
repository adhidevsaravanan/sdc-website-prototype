/** React Bits Shiny Text, using the theme accent instead of a fixed indigo gradient. */
export function ShinyText({ text, className = '' }: { text: string; className?: string }) {
  return <span className={`shiny-text ${className}`}>{text}</span>;
}
