import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  PenLine,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import AdSlot from "../components/AdSlot/AdSlot";
import ArticleCard from "../components/ArticleCard/ArticleCard";
import SEOMeta from "../components/SEO/SEOMeta";
import CategoryBadge from "../components/ui/CategoryBadge";
import EmptyState from "../components/ui/EmptyState";
import {
  useCategories,
  useFeaturedArticles,
  useLatestArticles,
  useWriters,
} from "../hooks/useBackend";
import { AdSlotPosition } from "../types";
import type { Article, Category, Writer } from "../types";

// ── Skeleton helpers ──────────────────────────────────────────────────────────

function FeaturedSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Skeleton className="aspect-[4/3] rounded-xl" />
      <div className="flex flex-col gap-6">
        <Skeleton className="aspect-[16/9] rounded-xl" />
        <Skeleton className="aspect-[16/9] rounded-xl" />
      </div>
    </div>
  );
}

function LatestSkeleton() {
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

// ── Category nav strip ────────────────────────────────────────────────────────

const FALLBACK_CATEGORIES: Category[] = [
  "Technology",
  "Culture",
  "Business",
  "Health",
  "Lifestyle",
  "Finance",
  "Travel",
  "Food",
  "Entertainment",
  "Sports",
  "Politics",
  "Education",
].map((n, i) => ({
  id: BigInt(i),
  name: n,
  slug: n.toLowerCase(),
  description: undefined,
}));

function CategoryNav({ categories }: { categories: Category[] }) {
  return (
    <section
      className="mb-10 rounded-2xl bg-muted/30 border border-border p-6"
      data-ocid="home.categories.section"
      aria-label="Browse categories"
    >
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-4 w-4 text-primary" />
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Browse by Category
        </h2>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id.toString()}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04, duration: 0.2 }}
          >
            <CategoryBadge
              category={cat.name}
              slug={cat.slug}
              data-ocid={`home.category.tab.${i + 1}`}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ── Sidebar ───────────────────────────────────────────────────────────────────

function SidebarPopularWriters({ writers }: { writers: Writer[] }) {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Users className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
          Popular Writers
        </h3>
      </div>
      <ul className="space-y-3">
        {writers.slice(0, 5).map((w, i) => (
          <li key={w.id.toString()}>
            <Link
              to="/writer/$username"
              params={{ username: w.username }}
              className="flex items-center gap-3 group"
              data-ocid={`home.sidebar.writer.item.${i + 1}`}
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center flex-shrink-0 text-xs font-bold text-primary">
                {w.displayName.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate">
                  {w.displayName}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  @{w.username}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SidebarTrendingCategories({
  categories,
}: {
  categories: Category[];
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="h-4 w-4 text-primary" />
        <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
          Trending Topics
        </h3>
      </div>
      <ul className="space-y-2">
        {categories.slice(0, 7).map((cat, i) => (
          <li key={cat.id.toString()}>
            <Link
              to="/category/$slug"
              params={{ slug: cat.slug }}
              className="flex items-center justify-between group"
              data-ocid={`home.sidebar.category.item.${i + 1}`}
            >
              <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                {cat.name}
              </span>
              <ArrowRight className="h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Sidebar({
  categories,
  writers,
}: {
  categories: Category[];
  writers: Writer[];
}) {
  return (
    <aside className="space-y-6" aria-label="Sidebar">
      <AdSlot position={AdSlotPosition.Sidebar} className="w-full" />
      <SidebarTrendingCategories categories={categories} />
      {writers.length > 0 && <SidebarPopularWriters writers={writers} />}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-5 text-center">
        <PenLine className="h-6 w-6 text-primary mx-auto mb-2" />
        <h3 className="font-semibold text-foreground mb-1">Share Your Story</h3>
        <p className="text-xs text-muted-foreground mb-3">
          Join thousands of writers on Narrist
        </p>
        <Button
          asChild
          size="sm"
          className="w-full"
          data-ocid="home.sidebar.write.button"
        >
          <Link to="/write">Start Writing</Link>
        </Button>
      </div>
    </aside>
  );
}

// ── Pagination ────────────────────────────────────────────────────────────────

interface PaginationProps {
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
}

function Pagination({ page, totalPages, onPage }: PaginationProps) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      <Button
        variant="outline"
        size="sm"
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
        data-ocid="home.latest.pagination_prev"
      >
        Previous
      </Button>
      <div className="flex gap-1">
        {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
          const p = i + 1;
          return (
            <Button
              key={p}
              variant={p === page ? "default" : "outline"}
              size="sm"
              onClick={() => onPage(p)}
              data-ocid={`home.latest.page.${p}`}
            >
              {p}
            </Button>
          );
        })}
      </div>
      <Button
        variant="outline"
        size="sm"
        disabled={page === totalPages}
        onClick={() => onPage(page + 1)}
        data-ocid="home.latest.pagination_next"
      >
        Next
      </Button>
    </div>
  );
}

// ── Featured hero ─────────────────────────────────────────────────────────────

function FeaturedHero({ articles }: { articles: Article[] }) {
  const [main, ...rest] = articles;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45 }}
        className="md:row-span-2"
      >
        <ArticleCard article={main} variant="featured" index={0} />
      </motion.div>
      {rest.slice(0, 2).map((article, i) => (
        <motion.div
          key={article.id.toString()}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: (i + 1) * 0.12 }}
        >
          <ArticleCard article={article} variant="default" index={i + 1} />
        </motion.div>
      ))}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

const PAGE_SIZE = 9;

export default function Home() {
  const [page, setPage] = React.useState(1);
  const offset = BigInt((page - 1) * PAGE_SIZE);

  const { data: featured, isLoading: featuredLoading } =
    useFeaturedArticles(3n);
  const { data: latest, isLoading: latestLoading } = useLatestArticles(
    BigInt(PAGE_SIZE + 1),
    offset,
  );
  const { data: categories } = useCategories();
  const { data: writers } = useWriters(10n, 0n);

  const displayCategories = categories?.length
    ? categories
    : FALLBACK_CATEGORIES;
  const displayWriters = writers ?? [];

  // Pagination: fetch one extra to know if there's a next page
  const hasNextPage = (latest?.length ?? 0) > PAGE_SIZE;
  const visibleLatest = latest?.slice(0, PAGE_SIZE) ?? [];
  const totalEstimatedPages = hasNextPage ? page + 1 : page;

  return (
    <>
      <SEOMeta
        title="Narrist — Stories Worth Reading"
        description="Discover insightful articles across tech, lifestyle, finance, health, and more. Premium storytelling for curious minds."
        ogType="website"
        keywords={[
          "blog",
          "articles",
          "tech",
          "lifestyle",
          "finance",
          "health",
          "culture",
          "stories",
        ]}
      />

      {/* Header ad */}
      <AdSlot
        position={AdSlotPosition.Header}
        className="mb-6 flex justify-center"
      />

      {/* InlineTop ad */}
      <AdSlot
        position={AdSlotPosition.InlineTop}
        className="mb-6 flex justify-center"
      />

      {/* Category strip */}
      <CategoryNav categories={displayCategories} />

      {/* Featured hero */}
      <section className="mb-12" data-ocid="home.hero.section">
        <div className="flex items-center gap-2 mb-6">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="eyebrow">Featured Stories</h2>
          <Badge
            variant="outline"
            className="ml-auto text-xs text-primary border-primary/30"
          >
            Editor's Pick
          </Badge>
        </div>
        {featuredLoading ? (
          <FeaturedSkeleton />
        ) : featured?.length ? (
          <FeaturedHero articles={featured} />
        ) : (
          <EmptyState
            icon={<BookOpen className="h-8 w-8" />}
            title="No featured stories yet"
            description="Our editors are curating the best content — check back soon."
            action={
              <Button asChild data-ocid="home.hero.write.button">
                <Link to="/write">
                  <PenLine className="h-4 w-4 mr-2" />
                  Start Writing
                </Link>
              </Button>
            }
          />
        )}
      </section>

      {/* Two-column layout: articles + sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">
        {/* Latest articles */}
        <section data-ocid="home.latest.section">
          <div className="flex items-center justify-between mb-6">
            <h2 className="headline-display text-xl font-bold">
              Latest Stories
            </h2>
            <span className="text-sm text-muted-foreground">Page {page}</span>
          </div>

          {latestLoading ? (
            <LatestSkeleton />
          ) : visibleLatest.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {visibleLatest.map((article, i) => (
                  <motion.div
                    key={article.id.toString()}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.35 }}
                  >
                    <ArticleCard
                      article={article}
                      variant="default"
                      index={i}
                    />
                  </motion.div>
                ))}
              </div>
              <Pagination
                page={page}
                totalPages={totalEstimatedPages}
                onPage={setPage}
              />
            </>
          ) : (
            <EmptyState
              icon={<BookOpen className="h-8 w-8" />}
              title="No stories published yet"
              description="Be the first to share your perspective with the world."
              action={
                <Button asChild data-ocid="home.latest.write.button">
                  <Link to="/write">Write the first story</Link>
                </Button>
              }
            />
          )}

          {/* Inline bottom ad */}
          <AdSlot
            position={AdSlotPosition.InlineBottom}
            className="mt-10 flex justify-center"
          />
        </section>

        {/* Sidebar */}
        <Sidebar categories={displayCategories} writers={displayWriters} />
      </div>
    </>
  );
}

import React from "react";
