import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  BookOpen,
  ChevronRight,
  Filter,
  Home,
  SlidersHorizontal,
} from "lucide-react";
import { motion } from "motion/react";
import AdSlot from "../components/AdSlot/AdSlot";
import ArticleCard from "../components/ArticleCard/ArticleCard";
import SEOMeta from "../components/SEO/SEOMeta";
import EmptyState from "../components/ui/EmptyState";
import { useArticlesByCategory, useCategories } from "../hooks/useBackend";
import { AdSlotPosition } from "../types";
import type { Article } from "../types";

// ── Types ─────────────────────────────────────────────────────────────────────

type SortOption = "newest" | "oldest" | "trending";
type DateRange = "all" | "month" | "year";

// ── Skeleton ──────────────────────────────────────────────────────────────────

function ArticleGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
        <div key={i} className="flex flex-col gap-3">
          <Skeleton className="aspect-[16/9] rounded-xl" />
          <Skeleton className="h-4 w-1/3 rounded" />
          <Skeleton className="h-5 rounded" />
          <Skeleton className="h-5 w-4/5 rounded" />
          <Skeleton className="h-4 w-1/2 rounded" />
        </div>
      ))}
    </div>
  );
}

// ── Sorting & filtering helpers ───────────────────────────────────────────────

function filterByDate(articles: Article[], range: DateRange): Article[] {
  if (range === "all") return articles;
  const now = Date.now();
  const cutoff =
    range === "month"
      ? now - 30 * 24 * 60 * 60 * 1000
      : now - 365 * 24 * 60 * 60 * 1000;
  return articles.filter((a) => {
    const ts = Number(a.publishedAt ?? a.createdAt) / 1_000_000;
    return ts >= cutoff;
  });
}

function sortArticles(articles: Article[], sort: SortOption): Article[] {
  const sorted = [...articles];
  if (sort === "newest") {
    sorted.sort(
      (a, b) =>
        Number(b.publishedAt ?? b.createdAt) -
        Number(a.publishedAt ?? a.createdAt),
    );
  } else if (sort === "oldest") {
    sorted.sort(
      (a, b) =>
        Number(a.publishedAt ?? a.createdAt) -
        Number(b.publishedAt ?? b.createdAt),
    );
  } else if (sort === "trending") {
    sorted.sort((a, b) => Number(b.viewCount) - Number(a.viewCount));
  }
  return sorted;
}

// ── Pagination ────────────────────────────────────────────────────────────────

interface PaginationProps {
  page: number;
  hasNext: boolean;
  onPage: (p: number) => void;
}

function Pagination({ page, hasNext, onPage }: PaginationProps) {
  if (page === 1 && !hasNext) return null;
  return (
    <div className="flex items-center justify-center gap-3 mt-10 pt-8 border-t border-border">
      <Button
        variant="outline"
        size="sm"
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
        data-ocid="category.pagination_prev"
      >
        ← Previous
      </Button>
      <span className="text-sm text-muted-foreground">Page {page}</span>
      <Button
        variant="outline"
        size="sm"
        disabled={!hasNext}
        onClick={() => onPage(page + 1)}
        data-ocid="category.pagination_next"
      >
        Next →
      </Button>
    </div>
  );
}

// ── Breadcrumb ────────────────────────────────────────────────────────────────

function Breadcrumb({ categoryName }: { categoryName: string }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6"
    >
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-primary transition-colors"
        data-ocid="category.breadcrumb.home.link"
      >
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />
      <span className="text-foreground font-medium">{categoryName}</span>
    </nav>
  );
}

// ── Category hero ─────────────────────────────────────────────────────────────

function CategoryHero({
  name,
  description,
  articleCount,
}: {
  name: string;
  description?: string;
  articleCount: number;
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-8 pb-8 border-b border-border"
      data-ocid="category.hero.section"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Category</p>
          <h1 className="headline-lg mb-3">{name}</h1>
          {description && (
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {articleCount > 0 && (
          <Badge
            variant="outline"
            className="flex-shrink-0 text-sm px-3 py-1 border-primary/30 text-primary"
          >
            {articleCount} {articleCount === 1 ? "story" : "stories"}
          </Badge>
        )}
      </div>
    </motion.header>
  );
}

// ── Filter bar ────────────────────────────────────────────────────────────────

interface FilterBarProps {
  sort: SortOption;
  dateRange: DateRange;
  onSort: (v: SortOption) => void;
  onDateRange: (v: DateRange) => void;
}

function FilterBar({ sort, dateRange, onSort, onDateRange }: FilterBarProps) {
  return (
    <div
      className="flex flex-wrap items-center gap-3 mb-8 p-4 bg-muted/30 rounded-xl border border-border"
      data-ocid="category.filter.section"
    >
      <div className="flex items-center gap-2 text-sm text-muted-foreground mr-auto">
        <SlidersHorizontal className="h-4 w-4" />
        <span className="font-medium">Filter & Sort</span>
      </div>
      <div className="flex items-center gap-2">
        <Filter className="h-3.5 w-3.5 text-muted-foreground" />
        <Select value={sort} onValueChange={(v) => onSort(v as SortOption)}>
          <SelectTrigger
            className="w-36 h-8 text-sm"
            data-ocid="category.sort.select"
          >
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest First</SelectItem>
            <SelectItem value="oldest">Oldest First</SelectItem>
            <SelectItem value="trending">Trending</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Select
        value={dateRange}
        onValueChange={(v) => onDateRange(v as DateRange)}
      >
        <SelectTrigger
          className="w-36 h-8 text-sm"
          data-ocid="category.date_range.select"
        >
          <SelectValue placeholder="Time range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Time</SelectItem>
          <SelectItem value="month">This Month</SelectItem>
          <SelectItem value="year">This Year</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

const PAGE_SIZE = 12;

export default function CategoryPage() {
  const { slug } = useParams({ from: "/category/$slug" });
  const [sort, setSort] = React.useState<SortOption>("newest");
  const [dateRange, setDateRange] = React.useState<DateRange>("all");
  const [page, setPage] = React.useState(1);

  const offset = BigInt((page - 1) * PAGE_SIZE);
  const { data: categories } = useCategories();
  const { data: rawArticles, isLoading } = useArticlesByCategory(
    slug,
    BigInt(PAGE_SIZE + 1),
    offset,
  );

  const category = categories?.find((c) => c.slug === slug);
  const categoryName =
    category?.name ?? slug.charAt(0).toUpperCase() + slug.slice(1);
  const categoryDescription = category?.description ?? undefined;

  // Apply client-side sort + date filter on current page data
  const filtered = React.useMemo(() => {
    const base = rawArticles?.slice(0, PAGE_SIZE) ?? [];
    return sortArticles(filterByDate(base, dateRange), sort);
  }, [rawArticles, sort, dateRange]);

  const hasNextPage = (rawArticles?.length ?? 0) > PAGE_SIZE;
  const articleCount = filtered.length;

  // Reset to page 1 when sort/filter/slug changes
  const prevFilters = React.useRef({ sort, dateRange, slug });
  if (
    prevFilters.current.sort !== sort ||
    prevFilters.current.dateRange !== dateRange ||
    prevFilters.current.slug !== slug
  ) {
    prevFilters.current = { sort, dateRange, slug };
    if (page !== 1) setPage(1);
  }

  return (
    <>
      <SEOMeta
        title={`${categoryName} — Narrist`}
        description={
          categoryDescription ??
          `Read the best ${categoryName} stories on Narrist. Insightful articles, perspectives, and analysis.`
        }
        ogType="website"
        keywords={[
          categoryName.toLowerCase(),
          "articles",
          "stories",
          "narrist",
        ]}
      />

      <Breadcrumb categoryName={categoryName} />

      <CategoryHero
        name={categoryName}
        description={categoryDescription}
        articleCount={articleCount}
      />

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10">
        {/* Main content */}
        <div data-ocid="category.articles.section">
          <FilterBar
            sort={sort}
            dateRange={dateRange}
            onSort={setSort}
            onDateRange={setDateRange}
          />

          {isLoading ? (
            <ArticleGridSkeleton />
          ) : filtered.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((article, i) => (
                  <motion.div
                    key={article.id.toString()}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.35 }}
                  >
                    <ArticleCard
                      article={article}
                      variant="default"
                      index={i}
                    />
                  </motion.div>
                ))}
              </div>
              <Pagination page={page} hasNext={hasNextPage} onPage={setPage} />
            </>
          ) : (
            <EmptyState
              icon={<BookOpen className="h-8 w-8" />}
              title={`No ${categoryName} stories yet`}
              description="Be the first to write about this topic and inspire others."
              data-ocid="category.articles.empty_state"
            />
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6" aria-label="Category sidebar">
          <AdSlot position={AdSlotPosition.Sidebar} className="w-full" />
          {/* Related categories */}
          {categories && categories.length > 1 && (
            <div className="bg-card border border-border rounded-xl p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                More Categories
              </h3>
              <ul className="space-y-2">
                {categories
                  .filter((c) => c.slug !== slug)
                  .slice(0, 8)
                  .map((cat, i) => (
                    <li key={cat.id.toString()}>
                      <Link
                        to="/category/$slug"
                        params={{ slug: cat.slug }}
                        className="flex items-center justify-between group text-sm"
                        data-ocid={`category.sidebar.cat.item.${i + 1}`}
                      >
                        <span className="text-foreground group-hover:text-primary transition-colors">
                          {cat.name}
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}

import React from "react";
