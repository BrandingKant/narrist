import { Input } from "@/components/ui/input";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { Search, SearchX, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ArticleCard from "../components/ArticleCard/ArticleCard";
import SEOMeta from "../components/SEO/SEOMeta";
import EmptyState from "../components/ui/EmptyState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { useSearchArticles } from "../hooks/useBackend";

function SearchStructuredData() {
  const ref = useRef<HTMLScriptElement>(null);
  useEffect(() => {
    const data = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Narrist",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${window.location.origin}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    };
    if (ref.current) {
      ref.current.textContent = JSON.stringify(data);
    }
  }, []);
  return <script ref={ref} type="application/ld+json" />;
}

const TRENDING_TOPICS = [
  "Technology",
  "Lifestyle",
  "Finance",
  "Health",
  "Travel",
  "Culture",
  "Education",
  "Business",
];

export default function SearchPage() {
  const searchParams = useSearch({ strict: false }) as { q?: string };
  const navigate = useNavigate();
  const [query, setQuery] = useState(searchParams.q ?? "");
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync URL → local state if navigated externally
  useEffect(() => {
    setQuery(searchParams.q ?? "");
    setDebouncedQuery(searchParams.q ?? "");
  }, [searchParams.q]);

  // Debounce input changes
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const { data: results, isLoading } = useSearchArticles(debouncedQuery);

  function handleQueryChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setQuery(val);
    navigate({ to: "/search", search: { q: val } });
  }

  function setTopicQuery(topic: string) {
    setQuery(topic);
    navigate({ to: "/search", search: { q: topic } });
    inputRef.current?.focus();
  }

  const hasQuery = debouncedQuery.length > 2;
  const hasResults = (results?.length ?? 0) > 0;

  return (
    <>
      <SEOMeta
        title={
          debouncedQuery ? `Search: "${debouncedQuery}"` : "Search Stories"
        }
        description="Search thousands of stories, articles, and perspectives on Narrist."
      />
      <SearchStructuredData />

      <div data-ocid="search.page" className="max-w-5xl mx-auto">
        {/* Search header zone */}
        <div className="text-center mb-10">
          <h1 className="headline-lg mb-3">Find Your Story</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Discover articles, writers, and perspectives across every topic that
            matters to you.
          </p>
        </div>

        {/* Search input */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
            <Input
              ref={inputRef}
              type="search"
              value={query}
              onChange={handleQueryChange}
              placeholder="Search articles, topics, writers…"
              className="pl-12 h-14 text-base rounded-xl shadow-sm"
              autoFocus
              data-ocid="search.input"
            />
          </div>

          {/* Result count */}
          {hasQuery && (
            <p
              className="text-sm text-muted-foreground mt-3 text-center"
              data-ocid="search.result_count"
            >
              {isLoading
                ? "Searching…"
                : `${results?.length ?? 0} result${results?.length !== 1 ? "s" : ""} for "${debouncedQuery}"`}
            </p>
          )}
        </div>

        {/* Trending topics (shown when no query) */}
        {!hasQuery && (
          <div
            className="max-w-2xl mx-auto mb-10"
            data-ocid="search.trending_topics"
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">
                Popular topics
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TRENDING_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setTopicQuery(topic)}
                  className="px-4 py-1.5 rounded-full text-sm font-medium border border-border bg-card hover:bg-muted hover:border-primary/40 transition-smooth"
                  data-ocid={`search.topic.${topic.toLowerCase()}`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {isLoading && hasQuery ? (
          <LoadingSpinner text="Searching stories…" />
        ) : hasQuery && !hasResults ? (
          <EmptyState
            icon={<SearchX className="h-8 w-8" />}
            title="No results found"
            description={`We couldn't find anything matching "${debouncedQuery}". Try different keywords or browse by category.`}
            data-ocid="search.empty_state"
          />
        ) : hasResults ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
            data-ocid="search.results.list"
          >
            {(results ?? []).map((article, i) => (
              <ArticleCard
                key={article.id.toString()}
                article={article}
                variant="default"
                index={i}
              />
            ))}
          </div>
        ) : (
          <div
            className="text-center text-muted-foreground py-16"
            data-ocid="search.prompt_state"
          >
            <Search className="h-14 w-14 mx-auto mb-4 opacity-10" />
            <p className="font-medium">Start typing to search for stories</p>
            <p className="text-sm mt-1 opacity-70">
              Search by title, category, topic, or author name
            </p>
          </div>
        )}
      </div>
    </>
  );
}
