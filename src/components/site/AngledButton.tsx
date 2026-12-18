import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

interface BaseProps {
  /**
   * light   = white bg / navy text → hover navy bg / white text (default)
   * dark    = navy bg / white text → hover deep navy
   * on-dark = white bg / navy text → hover ice-sky tint / navy text (for dark navy cards)
   */
  variant?: "light" | "dark" | "on-dark";
  size?: "md" | "lg";
  className?: string;
  children?: ReactNode;
}

type ButtonModeProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type LinkModeProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type AngledButtonProps = ButtonModeProps | LinkModeProps;

/**
 * Signature BSJ-inspired clip-path CTA button (renders <button> or <a> when href is set).
 * Resting: crisp sharp rectangle with a sky chevron.
 * Hover:   right edge morphs into an angled bevel, background shifts,
 *          and the sky chevron crossfades into a crimson arrow sliding right.
 */
export default function AngledButton({
  variant = "light",
  size = "md",
  className = "",
  children,
  ...rest
}: AngledButtonProps) {
  const base =
    "group/btn relative inline-flex items-center justify-center gap-3 " +
    "text-[14px] font-bold uppercase tracking-[1px] " +
    "transition-all duration-300 ease-out outline-none " +
    "focus-visible:ring-2 focus-visible:ring-sky focus-visible:ring-offset-2 " +
    "[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] " +
    "hover:[clip-path:polygon(0_0,calc(100%-12px)_0,100%_100%,0_100%)]";

  const variants =
    variant === "light"
      ? "bg-white text-primary hover:bg-primary hover:text-white focus-visible:ring-offset-white"
      : variant === "on-dark"
        ? "bg-white text-primary hover:bg-sky-tint hover:text-primary focus-visible:ring-offset-primary"
        : "bg-primary text-white hover:bg-primary-dark focus-visible:ring-offset-white";

  const sizes = size === "lg" ? "px-9 py-4.5" : "px-7 py-3.5";
  const classes = `${base} ${variants} ${sizes} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <span className="relative h-[18px] w-[18px] shrink-0 overflow-hidden" aria-hidden="true">
        <ChevronRight
          strokeWidth={1.6}
          className="absolute inset-0 text-sky transition-all duration-300 ease-out group-hover/btn:-translate-x-4 group-hover/btn:opacity-0"
        />
        <ArrowRight
          strokeWidth={1.6}
          className="absolute inset-0 translate-x-4 text-crimson opacity-0 transition-all duration-300 ease-out group-hover/btn:translate-x-[3px] group-hover/btn:opacity-100"
        />
      </span>
    </>
  );

  if ("href" in rest && typeof rest.href === "string") {
    return (
      <a className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
