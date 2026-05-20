import { Link } from "@tanstack/react-router";
import { Clock, Eye } from "lucide-react";
import type { Article } from "../../types";
import CategoryBadge from "../ui/CategoryBadge";

interface ArticleCardProps {
  article: Article;
  variant?: "default" | "featured" | "compact";
  index?: number;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function ArticleCard({
  article,
  variant = "default",
  index = 0,
}: ArticleCardProps) {
  if (variant === "featured") {
    return (
      <article
        className="group relative overflow-hidden rounded-xl card-elevated"
        data-ocid={`article.item.${index + 1}`}
      >
        <Link
          to="/article/$slug"
          params={{ slug: article.slug }}
          className="block"
        >
          {article.featuredImage ? (
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={article.featuredImage}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ) : (
            <div className="aspect-[16/9] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <span className="text-4xl font-display font-bold text-primary/30">
                N
              </span>
            </div>
          )}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <CategoryBadge
                category={article.category}
                slug={article.category.toLowerCase()}
              />
            </div>
            <h2 className="headline-display text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-3">
              {article.title}
            </h2>
            <p className="text-metadata line-clamp-2 mb-4 prose-article">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-3 text-metadata">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {Number(article.readTimeMinutes)} min read
              </span>
              <span className="flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                {Number(article.viewCount).toLocaleString()}
              </span>
              <span className="ml-auto">
                {formatDate(article.publishedAt ?? article.createdAt)}
              </span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article
        className="group flex gap-3 py-3 border-b border-border last:border-0"
        data-ocid={`article.item.${index + 1}`}
      >
        <Link
          to="/article/$slug"
          params={{ slug: article.slug }}
          className="flex gap-3 w-full"
        >
          {article.featuredImage && (
            <img
              src={article.featuredImage}
              alt={article.title}
              className="w-16 h-16 object-cover rounded-md flex-shrink-0"
            />
          )}
          <div className="min-w-0 flex-1">
            <CategoryBadge
              category={article.category}
              slug={article.category.toLowerCase()}
              clickable={false}
            />
            <h3 className="headline-display text-sm font-semibold mt-1 line-clamp-2 group-hover:text-primary transition-colors">
              {article.title}
            </h3>
            <p className="text-metadata text-xs mt-0.5">
              {formatDate(article.publishedAt ?? article.createdAt)}
            </p>
          </div>
        </Link>
      </article>
    );
  }

  // Default card
  return (
    <article
      className="group card-elevated overflow-hidden"
      data-ocid={`article.item.${index + 1}`}
    >
      <Link
        to="/article/$slug"
        params={{ slug: article.slug }}
        className="block"
      >
        {article.featuredImage ? (
          <div className="aspect-[16/9] overflow-hidden">
            <img
              src={article.featuredImage}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ) : (
          <div className="aspect-[16/9] bg-gradient-to-br from-muted to-muted/50" />
        )}
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <CategoryBadge
              category={article.category}
              slug={article.category.toLowerCase()}
            />
          </div>
          <h3 className="headline-display text-base md:text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          <p className="text-metadata text-sm line-clamp-2 mb-3">
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between text-metadata text-xs">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {Number(article.readTimeMinutes)} min
            </span>
            <span>{formatDate(article.publishedAt ?? article.createdAt)}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
