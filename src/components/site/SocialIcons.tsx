import type { SVGProps } from "react";

/**
 * Bespoke minimal geometric social brand glyphs, drawn to match lucide's
 * thin-stroke language (strokeWidth 1.6, round caps), as brand icons were
 * removed from newer lucide-react releases, so these keep the icon system
 * visually uniform.
 */

interface SocialIconProps extends SVGProps<SVGSVGElement> {
  strokeWidth?: number;
}

const svgDefaults: SocialIconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function InstagramIcon({ strokeWidth = 1.6, ...props }: SocialIconProps) {
  return (
    <svg {...svgDefaults} strokeWidth={strokeWidth} {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ strokeWidth = 1.6, ...props }: SocialIconProps) {
  return (
    <svg {...svgDefaults} strokeWidth={strokeWidth} {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function YoutubeIcon({ strokeWidth = 1.6, ...props }: SocialIconProps) {
  return (
    <svg {...svgDefaults} strokeWidth={strokeWidth} {...props}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" fill="currentColor" stroke="none" />
    </svg>
  );
}
