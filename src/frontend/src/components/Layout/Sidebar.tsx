import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { BookOpen, TrendingUp, Users } from "lucide-react";
import { useCategories, useWriters } from "../../hooks/useBackend";
import { AdSlotPosition } from "../../types";
import AdSlot from "../AdSlot/AdSlot";
import CategoryBadge from "../ui/CategoryBadge";

const ALL_CATEGORIES = [
  "Technology",
  "Lifestyle",
  "Finance",
  "Health",
  "Travel",
  "Food",
  "Entertainment",
  "Sports",
  "Politics",
  "Culture",
  "Education",
  "Business",
];

export default function Sidebar() {
  const { data: categories, isLoading: catsLoading } = useCategories();
  const { data: writers, isLoading: writersLoading } = useWriters(5n, 0n);

  const displayCategories = categories?.length
    ? categories
    : ALL_CATEGORIES.map((n, i) => ({
        id: BigInt(i),
        name: n,
        slug: n.toLowerCase(),
        description: undefined,
      }));

  return (
    <aside className="space-y-8" aria-label="Sidebar">
      {/* Sidebar Ad */}
      <AdSlot
        position={AdSlotPosition.Sidebar}
        className="flex justify-center"
      />

      {/* Categories */}
      <section data-ocid="sidebar.categories.section">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="h-4 w-4 text-primary" />
          <h3 className="eyebrow font-semibold">Categories</h3>
        </div>
        {catsLoading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-7 w-full rounded-full" />
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {displayCategories.map((cat) => (
              <CategoryBadge
                key={cat.id.toString()}
                category={cat.name}
                slug={cat.slug}
              />
            ))}
          </div>
        )}
      </section>

      <Separator />

      {/* Popular Writers */}
      <section data-ocid="sidebar.writers.section">
        <div className="flex items-center gap-2 mb-4">
          <Users className="h-4 w-4 text-primary" />
          <h3 className="eyebrow font-semibold">Popular Writers</h3>
        </div>
        {writersLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-9 w-9 rounded-full" />
                <div className="space-y-1 flex-1">
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
            ))}
          </div>
        ) : writers?.length ? (
          <div className="space-y-3">
            {writers.slice(0, 5).map((writer, i) => (
              <Link
                key={writer.id.toString()}
                to="/writer/$username"
                params={{ username: writer.username }}
                className="flex items-center gap-3 group"
                data-ocid={`sidebar.writer.item.${i + 1}`}
              >
                <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 border border-border group-hover:border-primary transition-colors">
                  {writer.profilePhoto ? (
                    <img
                      src={writer.profilePhoto}
                      alt={writer.displayName}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-sm font-bold text-primary">
                      {writer.displayName.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                    {writer.displayName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {Number(writer.articleCount)} articles
                  </p>
                </div>
                {writer.verified && (
                  <span
                    className="ml-auto text-xs text-accent"
                    title="Verified writer"
                  >
                    ✓
                  </span>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-metadata text-sm">No writers yet. Be the first!</p>
        )}
        <Button
          asChild
          variant="outline"
          size="sm"
          className="w-full mt-3"
          data-ocid="sidebar.writers.view-all.button"
        >
          <Link to="/writer/dashboard">View All Writers</Link>
        </Button>
      </section>

      <Separator />

      {/* Trending Topics */}
      <section data-ocid="sidebar.trending.section">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h3 className="eyebrow font-semibold">Trending Topics</h3>
        </div>
        <div className="space-y-1">
          {[
            "AI & Machine Learning",
            "Remote Work",
            "Climate Tech",
            "Personal Finance",
            "Mental Health",
          ].map((topic, i) => (
            <button
              key={topic}
              type="button"
              className="block w-full text-left px-2 py-1.5 text-sm text-foreground hover:text-primary hover:bg-muted rounded transition-colors"
              onClick={() => {
                // navigate to search
                window.location.href = `/search?q=${encodeURIComponent(topic)}`;
              }}
              data-ocid={`sidebar.trending.item.${i + 1}`}
            >
              <span className="text-muted-foreground mr-2">#{i + 1}</span>
              {topic}
            </button>
          ))}
        </div>
      </section>
    </aside>
  );
}
