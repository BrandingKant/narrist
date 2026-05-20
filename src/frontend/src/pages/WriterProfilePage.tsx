import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle2,
  Globe,
  Instagram,
  Linkedin,
  Twitter,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import ArticleCard from "../components/ArticleCard/ArticleCard";
import SEOMeta from "../components/SEO/SEOMeta";
import EmptyState from "../components/ui/EmptyState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import {
  useFollowWriter,
  useReader,
  useWriterArticles,
  useWriterByUsername,
} from "../hooks/useBackend";
import type { SocialLink } from "../types";

function SocialIcon({ platform }: { platform: string }) {
  const p = platform.toLowerCase();
  if (p === "twitter" || p === "x") return <Twitter className="h-4 w-4" />;
  if (p === "linkedin") return <Linkedin className="h-4 w-4" />;
  if (p === "instagram") return <Instagram className="h-4 w-4" />;
  return <Globe className="h-4 w-4" />;
}

function WriterProfileSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="bg-card border border-border rounded-xl p-8 mb-8">
        <div className="flex items-start gap-6">
          <Skeleton className="h-24 w-24 rounded-full flex-shrink-0" />
          <div className="flex-1 space-y-3">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-full max-w-md" />
            <Skeleton className="h-4 w-3/4 max-w-sm" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders have no identity
          <Skeleton key={i} className="h-64 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export default function WriterProfilePage() {
  const { username } = useParams({ from: "/writer/$username" });
  const { isAuthenticated, principal } = useAuth();
  const { data: writer, isLoading } = useWriterByUsername(username);
  const { data: articles, isLoading: articlesLoading } = useWriterArticles(
    writer?.id ?? null,
    20n,
    0n,
  );
  const { data: reader } = useReader(
    isAuthenticated ? (principal ?? null) : null,
  );
  const followWriter = useFollowWriter();

  const isFollowing = reader?.followedWriters?.some(
    (id) => id.toString() === writer?.id?.toString(),
  );

  const handleFollow = () => {
    if (!isAuthenticated || !principal || !writer) {
      toast.error("Sign in to follow writers");
      return;
    }
    followWriter.mutate(
      { principal, writerId: writer.id },
      {
        onSuccess: () => toast.success(`Following ${writer.displayName}`),
        onError: () => toast.error("Could not follow writer"),
      },
    );
  };

  if (isLoading) return <WriterProfileSkeleton />;

  if (!writer) {
    return (
      <EmptyState
        title="Writer not found"
        description="This writer profile doesn't exist or may have been removed."
        action={
          <Button variant="outline" asChild>
            <a href="/">Back to Home</a>
          </Button>
        }
      />
    );
  }

  const publishedArticles =
    articles?.filter((a) => a.status === "Published") ?? [];

  return (
    <>
      <SEOMeta
        title={`${writer.displayName} — Narrist`}
        description={
          writer.bio ?? `Read articles by ${writer.displayName} on Narrist.`
        }
        ogImage={writer.profilePhoto}
      />

      <div data-ocid="writer.profile.page">
        {/* Hero section */}
        <div className="relative bg-gradient-to-br from-card to-muted/30 border border-border rounded-2xl overflow-hidden mb-10">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none select-none">
            <div className="absolute top-0 right-0 w-72 h-72 bg-primary rounded-full translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent rounded-full -translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="relative p-6 md:p-10">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="h-24 w-24 md:h-28 md:w-28 rounded-full bg-primary/10 border-4 border-background shadow-lg flex items-center justify-center overflow-hidden">
                  {writer.profilePhoto ? (
                    <img
                      src={writer.profilePhoto}
                      alt={writer.displayName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="headline-display text-3xl font-bold text-primary">
                      {writer.displayName.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                {writer.verified && (
                  <div
                    className="absolute -bottom-1 -right-1 bg-background rounded-full p-0.5"
                    title="Verified writer"
                  >
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                  <div>
                    <h1 className="headline-display text-2xl md:text-3xl font-bold text-foreground">
                      {writer.displayName}
                    </h1>
                    <p className="text-metadata mt-0.5">@{writer.username}</p>
                  </div>
                  {!isFollowing ? (
                    <Button
                      onClick={handleFollow}
                      disabled={followWriter.isPending}
                      data-ocid="writer.follow.button"
                      size="sm"
                      className="gap-1.5"
                    >
                      <UserPlus className="h-4 w-4" />
                      Follow
                    </Button>
                  ) : (
                    <Badge
                      variant="secondary"
                      className="px-3 py-1.5"
                      data-ocid="writer.following.badge"
                    >
                      Following
                    </Badge>
                  )}
                </div>

                {writer.bio && (
                  <p className="text-sm md:text-base text-foreground leading-relaxed mb-4 max-w-2xl">
                    {writer.bio}
                  </p>
                )}

                {/* Stats row */}
                <div className="flex flex-wrap gap-4 items-center mb-4">
                  <div
                    className="flex items-center gap-1.5 text-sm"
                    data-ocid="writer.stat.articles"
                  >
                    <BookOpen className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-foreground">
                      {publishedArticles.length}
                    </span>
                    <span className="text-muted-foreground">
                      article{publishedArticles.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                  {writer.totalEarnings > 0 && (
                    <div className="flex items-center gap-1.5 text-sm">
                      <span className="text-muted-foreground">Earnings:</span>
                      <span className="font-semibold text-accent">
                        ${writer.totalEarnings.toFixed(2)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Categories */}
                {writer.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {writer.categories.map((cat) => (
                      <Badge key={cat} variant="secondary" className="text-xs">
                        {cat}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Social links */}
                {writer.socialLinks.length > 0 && (
                  <div className="flex gap-3 mt-2">
                    {writer.socialLinks.map((link: SocialLink) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors p-1.5 rounded-md hover:bg-muted"
                        aria-label={link.platform}
                        data-ocid={`writer.social.${link.platform.toLowerCase()}`}
                      >
                        <SocialIcon platform={link.platform} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Articles section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="headline-display text-xl font-bold">
              Articles by {writer.displayName}
            </h2>
            <Badge variant="outline" className="text-xs">
              {publishedArticles.length} published
            </Badge>
          </div>

          {articlesLoading ? (
            <LoadingSpinner text="Loading articles…" />
          ) : publishedArticles.length > 0 ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
              data-ocid="writer.articles.list"
            >
              {publishedArticles.map((article, i) => (
                <ArticleCard
                  key={article.id.toString()}
                  article={article}
                  variant="default"
                  index={i}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<BookOpen className="h-8 w-8" />}
              title="No articles published yet"
              description={`${writer.displayName} hasn't published any stories yet. Check back soon!`}
            />
          )}
        </section>
      </div>
    </>
  );
}
