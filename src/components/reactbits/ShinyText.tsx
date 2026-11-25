interface ShinyTextProps {
  text: string;
  className?: string;
  shimmerWidth?: number;
}

export function ShinyText({ text, className = '', shimmerWidth = 100 }: ShinyTextProps) {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent animate-shimmer ${className}`}
      style={{
        backgroundImage: `linear-gradient(120deg, #818cf8 0%, #c4b5fd 25%, #22d3ee 50%, #818cf8 75%, #818cf8 100%)`,
        backgroundSize: `${shimmerWidth * 2}% 100%`,
      }}
    >
      {text}
    </span>
  );
}
