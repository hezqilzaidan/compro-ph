import type { NewsItem } from "@/data/schoolData";

const pillStyles: Record<NewsItem["categoryColor"], string> = {
  primary: "bg-primary text-white",
  sky: "bg-sky-deep text-white",
  gold: "bg-gold text-primary", // gold always paired with dark text per brand rule
  emerald: "bg-emerald text-white",
};

interface CategoryPillProps {
  category: string;
  color: NewsItem["categoryColor"];
  className?: string;
}

/**
 * Angled parallelogram category badge (signature BSJ editorial device).
 */
export default function CategoryPill({ category, color, className = "" }: CategoryPillProps) {
  return (
    <span
      className={`inline-flex items-center px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] [clip-path:polygon(8px_0,100%_0,calc(100%-8px)_100%,0_100%)] ${pillStyles[color]} ${className}`}
    >
      {category}
    </span>
  );
}
