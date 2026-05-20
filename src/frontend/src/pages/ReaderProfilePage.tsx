import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Bookmark,
  LogIn,
  Monitor,
  Moon,
  Save,
  Sun,
  User,
  UserCheck,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";
import { ThemePreference } from "../backend";
import ArticleCard from "../components/ArticleCard/ArticleCard";
import SEOMeta from "../components/SEO/SEOMeta";
import EmptyState from "../components/ui/EmptyState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import {
  useArticle,
  useFollowedWriters,
  useReader,
  useRemoveSavedArticle,
  useUnfollowWriter,
} from "../hooks/useBackend";
import type { ArticleId } from "../types";

// ── Update Reader hook (not exported from useBackend, defined locally) ─────
function useUpdateReader() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      principal,
      bio,
      themePreference,
    }: {
      principal: import("@icp-sdk/core/principal").Principal;
      bio: string | null;
      themePreference: ThemePreference | null;
    }) => actor!.updateReader(principal, bio, themePreference),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reader"] }),
  });
}

// ── Saved Article Row ──────────────────────────────────────────────────────
function SavedArticleRow({
  articleId,
  index,
  onUnsave,
}: {
  articleId: ArticleId;
  index: number;
  onUnsave: (id: ArticleId) => void;
}) {
  const { data: article, isLoading } = useArticle(articleId);

  if (isLoading) return <Skeleton className="h-16 rounded-lg" />;
  if (!article) return null;

  return (
    <div
      className="flex items-start justify-between gap-3 p-3 rounded-lg border border-border bg-card hover:bg-muted/30 transition-smooth"
      data-ocid={`reader.saved.item.${index + 1}`}
    >
      <Link
        to="/article/$slug"
        params={{ slug: article.slug }}
        className="flex-1 min-w-0 group"
      >
        <p className="text-sm font-semibold line-clamp-1 group-hover:text-primary transition-colors">
          {article.title}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
          {article.category} · {Number(article.readTimeMinutes)} min read
        </p>
      </Link>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
        onClick={() => onUnsave(articleId)}
        aria-label="Unsave article"
        data-ocid={`reader.unsave.button.${index + 1}`}
      >
        <X className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function ReaderProfilePage() {
  const { isAuthenticated, isInitializing, login, principal } = useAuth();
  const { data: reader, isLoading } = useReader(
    isAuthenticated ? (principal ?? null) : null,
  );
  const { data: followedWriters, isLoading: writersLoading } =
    useFollowedWriters(isAuthenticated ? (principal ?? null) : null);

  const updateReader = useUpdateReader();
  const removeSaved = useRemoveSavedArticle();
  const unfollowWriter = useUnfollowWriter();

  const [editingBio, setEditingBio] = useState(false);
  const [bioValue, setBioValue] = useState("");
  const [selectedTheme, setSelectedTheme] = useState<ThemePreference>(
    ThemePreference.System,
  );

  // Initialise local state when reader data arrives
  if (
    reader &&
    !editingBio &&
    selectedTheme === ThemePreference.System &&
    reader.themePreference !== ThemePreference.System
  ) {
    setSelectedTheme(reader.themePreference);
  }

  if (isInitializing || isLoading)
    return <LoadingSpinner text="Loading profile…" />;

  if (!isAuthenticated) {
    return (
      <>
        <SEOMeta title="My Profile" />
        <EmptyState
          icon={<LogIn className="h-8 w-8" />}
          title="Sign in to view your profile"
          description="Create a reader account to save articles, follow writers, and track your reading history."
          action={
            <Button onClick={login} data-ocid="reader.profile.login.button">
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          }
        />
      </>
    );
  }

  const handleSaveBio = () => {
    if (!principal) return;
    updateReader.mutate(
      { principal, bio: bioValue || null, themePreference: null },
      {
        onSuccess: () => {
          setEditingBio(false);
          toast.success("Bio updated");
        },
        onError: () => toast.error("Failed to update bio"),
      },
    );
  };

  const handleThemeChange = (val: string) => {
    const theme = val as ThemePreference;
    setSelectedTheme(theme);
    if (!principal) return;
    updateReader.mutate(
      { principal, bio: null, themePreference: theme },
      {
        onSuccess: () => toast.success("Theme preference saved"),
        onError: () => toast.error("Failed to save theme preference"),
      },
    );
  };

  const handleUnsave = (articleId: ArticleId) => {
    if (!principal) return;
    removeSaved.mutate(
      { principal, articleId },
      { onSuccess: () => toast.success("Article removed from saved") },
    );
  };

  const handleUnfollow = (
    writerId: import("@icp-sdk/core/principal").Principal,
  ) => {
    if (!principal) return;
    unfollowWriter.mutate(
      { principal, writerId },
      { onSuccess: () => toast.success("Unfollowed writer") },
    );
  };

  const savedArticles = reader?.savedArticles ?? [];
  const readHistory = reader?.readHistory.slice(0, 10) ?? [];

  return (
    <>
      <SEOMeta title="My Profile" />
      <div
        className="max-w-3xl mx-auto space-y-8"
        data-ocid="reader.profile.page"
      >
        {/* ── Header ── */}
        <div className="flex items-start gap-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center shrink-0">
            <User className="h-7 w-7 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="headline-md mb-1">My Profile</h1>
            {principal && (
              <p className="text-metadata text-xs font-mono truncate max-w-xs">
                {principal.toString().slice(0, 32)}…
              </p>
            )}
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <Badge variant="outline" className="text-xs">
                <BookOpen className="h-3 w-3 mr-1" />
                {readHistory.length} articles read
              </Badge>
              <Badge variant="outline" className="text-xs">
                <Bookmark className="h-3 w-3 mr-1" />
                {savedArticles.length} saved
              </Badge>
              <Badge variant="outline" className="text-xs">
                <UserCheck className="h-3 w-3 mr-1" />
                {followedWriters?.length ?? 0} followed
              </Badge>
            </div>
          </div>
        </div>

        {/* ── Bio Card ── */}
        <Card data-ocid="reader.bio.card">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">About Me</CardTitle>
              {!editingBio && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setBioValue(reader?.bio ?? "");
                    setEditingBio(true);
                  }}
                  data-ocid="reader.bio.edit.button"
                >
                  Edit
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {editingBio ? (
              <div className="space-y-3">
                <Textarea
                  value={bioValue}
                  onChange={(e) => setBioValue(e.target.value)}
                  placeholder="Tell the world about yourself…"
                  rows={4}
                  maxLength={500}
                  className="resize-none"
                  data-ocid="reader.bio.textarea"
                />
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={handleSaveBio}
                    disabled={updateReader.isPending}
                    data-ocid="reader.bio.save.button"
                  >
                    <Save className="h-3.5 w-3.5 mr-1.5" />
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setEditingBio(false)}
                    data-ocid="reader.bio.cancel.button"
                  >
                    Cancel
                  </Button>
                  <span className="text-xs text-muted-foreground ml-auto">
                    {bioValue.length}/500
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                {reader?.bio ?? "No bio set yet. Click Edit to add one."}
              </p>
            )}
          </CardContent>
        </Card>

        {/* ── Theme Preference ── */}
        <Card data-ocid="reader.theme.card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Theme Preference</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={selectedTheme}
              onValueChange={handleThemeChange}
              className="flex flex-wrap gap-3"
              data-ocid="reader.theme.select"
            >
              {[
                {
                  val: ThemePreference.Light,
                  label: "Light",
                  icon: Sun,
                },
                { val: ThemePreference.Dark, label: "Dark", icon: Moon },
                {
                  val: ThemePreference.System,
                  label: "System",
                  icon: Monitor,
                },
              ].map(({ val, label, icon: Icon }) => (
                <div key={val}>
                  <RadioGroupItem
                    value={val}
                    id={`theme-${val}`}
                    className="sr-only"
                  />
                  <Label
                    htmlFor={`theme-${val}`}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border cursor-pointer transition-smooth text-sm font-medium ${
                      selectedTheme === val
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-card hover:bg-muted/40 text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* ── Saved Articles ── */}
        <section data-ocid="reader.saved.section">
          <div className="flex items-center gap-2 mb-4">
            <Bookmark className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold headline-display">
              Saved Articles
            </h2>
            <Badge variant="secondary" className="ml-auto">
              {savedArticles.length}
            </Badge>
          </div>
          {savedArticles.length === 0 ? (
            <EmptyState
              icon={<Bookmark className="h-7 w-7" />}
              title="No saved articles yet"
              description="Browse articles and click the bookmark icon to save them here."
              data-ocid="reader.saved.empty_state"
            />
          ) : (
            <div className="space-y-2">
              {savedArticles.map((id, i) => (
                <SavedArticleRow
                  key={id.toString()}
                  articleId={id}
                  index={i}
                  onUnsave={handleUnsave}
                />
              ))}
            </div>
          )}
        </section>

        {/* ── Reading History ── */}
        <section data-ocid="reader.history.section">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold headline-display">
              Recently Read
            </h2>
            <Badge variant="secondary" className="ml-auto">
              {readHistory.length}
            </Badge>
          </div>
          {readHistory.length === 0 ? (
            <EmptyState
              icon={<BookOpen className="h-7 w-7" />}
              title="No reading history yet"
              description="Articles you read will appear here."
              data-ocid="reader.history.empty_state"
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {readHistory.map((id, i) => (
                <RecentArticleCard
                  key={id.toString()}
                  articleId={id}
                  index={i}
                />
              ))}
            </div>
          )}
        </section>

        {/* ── Followed Writers ── */}
        <section data-ocid="reader.followed.section">
          <div className="flex items-center gap-2 mb-4">
            <UserCheck className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold headline-display">
              Followed Writers
            </h2>
            <Badge variant="secondary" className="ml-auto">
              {followedWriters?.length ?? 0}
            </Badge>
          </div>
          {writersLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-20 rounded-xl" />
              ))}
            </div>
          ) : followedWriters?.length === 0 || !followedWriters ? (
            <EmptyState
              icon={<UserCheck className="h-7 w-7" />}
              title="Not following anyone yet"
              description="Follow writers to see their latest content in your feed."
              data-ocid="reader.followed.empty_state"
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {followedWriters.map((writer, i) => (
                <Card
                  key={writer.id.toString()}
                  className="group hover:shadow-md transition-smooth"
                  data-ocid={`reader.followed.item.${i + 1}`}
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    {writer.profilePhoto ? (
                      <img
                        src={writer.profilePhoto}
                        alt={writer.displayName}
                        className="h-10 w-10 rounded-full object-cover border border-border shrink-0"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-primary/10 border border-border flex items-center justify-center shrink-0">
                        <User className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <Link
                        to="/writer/$username"
                        params={{ username: writer.username }}
                        className="text-sm font-semibold hover:text-primary transition-colors block truncate"
                      >
                        {writer.displayName}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        @{writer.username} · {Number(writer.articleCount)}{" "}
                        articles
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs text-muted-foreground hover:text-destructive shrink-0"
                      onClick={() => handleUnfollow(writer.id)}
                      data-ocid={`reader.unfollow.button.${i + 1}`}
                    >
                      Unfollow
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

// ── Recent Article Card ────────────────────────────────────────────────────
function RecentArticleCard({
  articleId,
  index,
}: {
  articleId: ArticleId;
  index: number;
}) {
  const { data: article, isLoading } = useArticle(articleId);
  if (isLoading) return <Skeleton className="h-32 rounded-xl" />;
  if (!article) return null;
  return <ArticleCard article={article} variant="compact" index={index} />;
}
