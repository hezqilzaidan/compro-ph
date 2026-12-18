import { mediaAssets } from "@/data/mediaAssets";
import { schoolInfo } from "@/data/schoolData";
import SafeImage from "@/components/site/SafeImage";
import { scrollToSection } from "@/lib/actions";

interface LogoProps {
  /** Click scrolls back to top (hero). */
  onNavigateHome?: () => void;
  /** "light" = white text + stroked logo (on dark bg); "dark" = navy text + transparent logo (on light glass). */
  tone?: "light" | "dark";
  /** Slightly sleeker proportions when displayed in the floating scrolled navbar. */
  compact?: boolean;
  /** Stacked vertical layout (used in Footer center column). */
  stacked?: boolean;
  className?: string;
}

/**
 * Clean borderless transparent logo mark:
 *  - On dark surfaces: crisp modern white contour stroke (`logo-light-stroke.png`)
 *  - On light glass:   pure transparent cutout (`logo-transparent.png`)
 * Paired with a modern hairline structural divider before the school wordmark.
 */
export default function Logo({
  onNavigateHome,
  tone = "light",
  compact = false,
  stacked = false,
  className = "",
}: LogoProps) {
  const isDarkText = tone === "dark";
  const logoSrc = isDarkText ? mediaAssets.logoTransparent : mediaAssets.logoLightStroke;

  return (
    <a
      href="#beranda"
      onClick={(e) => {
        e.preventDefault();
        if (onNavigateHome) onNavigateHome();
        else scrollToSection("beranda");
      }}
      className={`group/logo flex items-center ${stacked ? "flex-col gap-3" : "gap-3"} ${className}`}
      aria-label={`${schoolInfo.name} — kembali ke beranda`}
    >
      <SafeImage
        src={logoSrc}
        alt={`Logo ${schoolInfo.name}`}
        className={`shrink-0 object-contain transition-transform duration-300 group-hover/logo:scale-105 ${
          stacked
            ? "h-16 w-16"
            : compact
              ? "h-10 w-10 md:h-11 md:w-11"
              : "h-11 w-11 md:h-12 md:w-12"
        }`}
        priority
      />

      {/* Modern structural hairline accent separating logo mark and wordmark */}
      {!stacked && (
        <span
          aria-hidden="true"
          className={`w-px shrink-0 transition-all duration-300 ${
            compact ? "h-7" : "h-8"
          } ${
            isDarkText
              ? "bg-gradient-to-b from-transparent via-primary/25 to-transparent"
              : "bg-gradient-to-b from-transparent via-white/35 to-transparent"
          }`}
        />
      )}

      <span
        className={`flex flex-col leading-tight transition-colors duration-300 ${
          isDarkText ? "text-primary" : "text-white"
        }`}
      >
        <span
          className={`font-extrabold tracking-wide transition-all duration-300 ${
            compact ? "text-[14px] md:text-[15px]" : "text-[15px] md:text-base"
          }`}
        >
          {schoolInfo.name}
        </span>
        <span
          className={`font-semibold uppercase tracking-[0.24em] transition-colors duration-300 ${
            compact ? "text-[9px]" : "text-[9.5px] md:text-[10px]"
          } ${isDarkText ? "text-primary/60" : "text-white/70"}`}
        >
          {schoolInfo.nameShort}
        </span>
      </span>
    </a>
  );
}
