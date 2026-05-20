import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";

const CATEGORY_COLORS: Record<string, string> = {
  Technology:
    "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  Lifestyle: "bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300",
  Finance:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300",
  Health:
    "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  Travel: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300",
  Food: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  Entertainment:
    "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  Sports: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  Politics:
    "bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-300",
  Culture:
    "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
  Education:
    "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300",
  Business: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
};

interface CategoryBadgeProps {
  category: string;
  slug?: string;
  className?: string;
  clickable?: boolean;
}

export default function CategoryBadge({
  category,
  slug,
  className,
  clickable = true,
}: CategoryBadgeProps) {
  const colorClass =
    CATEGORY_COLORS[category] ?? "bg-muted text-muted-foreground";
  const baseClass = cn(
    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-smooth",
    colorClass,
    clickable && "hover:opacity-80 cursor-pointer",
    className,
  );

  if (clickable && slug) {
    return (
      <Link
        to="/category/$slug"
        params={{ slug }}
        className={baseClass}
        data-ocid="category.badge"
      >
        {category}
      </Link>
    );
  }

  return (
    <span className={baseClass} data-ocid="category.badge">
      {category}
    </span>
  );
}
