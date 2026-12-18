import { useId } from "react";

interface WatermarkProps {
  className?: string;
}

/**
 * Ultra-subtle Islamic star-lattice / batik-inspired geometric watermark.
 * Sits behind white major sections (opacity ~0.045) so the canvas feels
 * bespoke without ever competing with text or photography.
 */
export default function Watermark({ className = "" }: WatermarkProps) {
  const id = useId();

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-[0.045] ${className}`}
    >
      <defs>
        <pattern
          id={`watermark-${id}`}
          width="112"
          height="112"
          patternUnits="userSpaceOnUse"
        >
          {/* Eight-pointed star (two rotated squares) with connective lattice */}
          <g fill="none" stroke="#009FE3" strokeWidth="1.2">
            <path d="M56 8 L62 50 L104 56 L62 62 L56 104 L50 62 L8 56 L50 50 Z" />
            <path d="M56 32 L60.5 51.5 L80 56 L60.5 60.5 L56 80 L51.5 60.5 L32 56 L51.5 51.5 Z" />
            <path d="M8 56 L56 8 M104 56 L56 8 M8 56 L56 104 M104 56 L56 104" strokeOpacity="0.5" />
            <circle cx="56" cy="56" r="5" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#watermark-${id})`} />
    </svg>
  );
}
