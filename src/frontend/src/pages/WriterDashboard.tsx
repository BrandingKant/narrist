import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle,
  DollarSign,
  Edit,
  Eye,
  Globe,
  Linkedin,
  LogIn,
  PenLine,
  Plus,
  Settings,
  Trash2,
  TrendingUp,
  Twitter,
  X,
  XCircle,
} from "lucide-react";
import { type ChangeEvent, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import SEOMeta from "../components/SEO/SEOMeta";
import EmptyState from "../components/ui/EmptyState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import {
  useApproveComment,
  useDeleteArticle,
  usePendingComments,
  usePublishArticle,
  useRejectComment,
  useTotalWriterEarnings,
  useUpdateWriter,
  useWriter,
  useWriterArticles,
  useWriterRevenue,
} from "../hooks/useBackend";
import { ArticleStatus } from "../types";
import type { Article, RevenueEntry, SocialLink } from "../types";

// ── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function groupRevenueByMonth(entries: RevenueEntry[]) {
  const map: Record<string, number> = {};
  for (const e of entries) {
    const month = e.period.slice(0, 7); // "YYYY-MM"
    map[month] = (map[month] ?? 0) + e.writerShare;
  }
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, amount]) => ({ month, amount: +amount.toFixed(2) }));
}

function statusColor(status: ArticleStatus) {
  if (status === ArticleStatus.Published) return "default";
  if (status === ArticleStatus.Draft) return "secondary";
  if (status === ArticleStatus.Archived) return "outline";
  return "secondary";
}

// ── Sub-components ────────────────────────────────────────────────────────────

function ArticleRow({
  article,
  index,
  onDelete,
}: { article: Article; index: number; onDelete: (id: bigint) => void }) {
  const publishArticle = usePublishArticle();
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors"
      data-ocid={`dashboard.article.item.${index + 1}`}
    >
      {article.featuredImage && (
        <img
          src={article.featuredImage}
          alt={article.title}
          className="w-full sm:w-16 h-24 sm:h-12 object-cover rounded-md flex-shrink-0"
        />
      )}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <Badge variant={statusColor(article.status)} className="text-xs">
            {article.status}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {formatDate(article.updatedAt)}
          </span>
        </div>
        <p className="font-medium text-sm text-foreground truncate">
          {article.title}
        </p>
        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
          <Eye className="h-3 w-3" />
          {Number(article.viewCount).toLocaleString()} views
        </p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {article.status === ArticleStatus.Draft && (
          <Button
            size="sm"
            variant="outline"
            data-ocid={`dashboard.publish.button.${index + 1}`}
            disabled={publishArticle.isPending}
            onClick={() =>
              publishArticle.mutate(article.id, {
                onSuccess: () => toast.success("Article published!"),
                onError: () => toast.error("Failed to publish"),
              })
            }
          >
            <TrendingUp className="h-3.5 w-3.5 mr-1" />
            Publish
          </Button>
        )}
        {article.status === ArticleStatus.Published && (
          <Button size="sm" variant="ghost" asChild>
            <Link to="/article/$slug" params={{ slug: article.slug }}>
              <Eye className="h-3.5 w-3.5 mr-1" />
              View
            </Link>
          </Button>
        )}
        <Button
          size="sm"
          variant="ghost"
          data-ocid={`dashboard.edit.button.${index + 1}`}
          onClick={() =>
            navigate({
              to: "/write",
              search: { articleId: article.id.toString() },
            })
          }
        >
          <Edit className="h-3.5 w-3.5" />
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="text-destructive hover:text-destructive"
          data-ocid={`dashboard.delete.button.${index + 1}`}
          onClick={() => onDelete(article.id)}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}

// ── Settings tab ──────────────────────────────────────────────────────────────

function SettingsTab({
  writer,
}: {
  writer: {
    bio?: string;
    profilePhoto?: string;
    socialLinks: SocialLink[];
    categories: string[];
  };
}) {
  const [bio, setBio] = useState(writer.bio ?? "");
  const [photo, setPhoto] = useState(writer.profilePhoto ?? "");
  const [links, setLinks] = useState<SocialLink[]>(writer.socialLinks ?? []);
  const [newPlatform, setNewPlatform] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const updateWriter = useUpdateWriter();
  const { principal } = useAuth();

  const addLink = () => {
    if (!newPlatform.trim() || !newUrl.trim()) return;
    setLinks((prev) => [
      ...prev,
      { platform: newPlatform.trim(), url: newUrl.trim() },
    ]);
    setNewPlatform("");
    setNewUrl("");
  };

  const removeLink = (url: string) =>
    setLinks((prev) => prev.filter((l) => l.url !== url));

  const handleSave = () => {
    if (!principal) return;
    updateWriter.mutate(
      {
        principal,
        updates: {
          bio: bio || undefined,
          profilePhoto: photo || undefined,
          socialLinks: links,
        },
      },
      {
        onSuccess: () => toast.success("Profile updated!"),
        onError: () => toast.error("Failed to save changes"),
      },
    );
  };

  return (
    <div className="space-y-6 max-w-2xl" data-ocid="dashboard.settings.panel">
      <div className="space-y-2">
        <Label htmlFor="settings-photo">Profile Photo URL</Label>
        <Input
          id="settings-photo"
          value={photo}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setPhoto(e.target.value)
          }
          placeholder="https://example.com/photo.jpg"
          data-ocid="settings.photo.input"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="settings-bio">Bio</Label>
        <Textarea
          id="settings-bio"
          value={bio}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
            setBio(e.target.value)
          }
          placeholder="Tell readers about yourself..."
          rows={4}
          data-ocid="settings.bio.textarea"
        />
      </div>

      <div className="space-y-3">
        <Label>Social Links</Label>
        {links.map((link) => (
          <div
            key={link.url}
            className="flex items-center gap-2 p-2 bg-muted/40 rounded-md"
          >
            {link.platform === "twitter" && (
              <Twitter className="h-4 w-4 text-muted-foreground" />
            )}
            {link.platform === "linkedin" && (
              <Linkedin className="h-4 w-4 text-muted-foreground" />
            )}
            {link.platform !== "twitter" && link.platform !== "linkedin" && (
              <Globe className="h-4 w-4 text-muted-foreground" />
            )}
            <span className="text-sm flex-1 truncate">
              <span className="font-medium capitalize">{link.platform}:</span>{" "}
              {link.url}
            </span>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => removeLink(link.url)}
              aria-label="Remove link"
              data-ocid="settings.remove_link.button"
              className="h-6 w-6 p-0 text-destructive hover:text-destructive"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        ))}
        <div className="flex gap-2">
          <Input
            placeholder="Platform (e.g. twitter)"
            value={newPlatform}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setNewPlatform(e.target.value)
            }
            className="max-w-36"
            data-ocid="settings.new_platform.input"
          />
          <Input
            placeholder="https://..."
            value={newUrl}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setNewUrl(e.target.value)
            }
            data-ocid="settings.new_url.input"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={addLink}
            data-ocid="settings.add_link.button"
            className="flex-shrink-0"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Button
        onClick={handleSave}
        disabled={updateWriter.isPending}
        data-ocid="settings.save.button"
      >
        {updateWriter.isPending ? "Saving…" : "Save Changes"}
      </Button>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function WriterDashboard() {
  const { isAuthenticated, login, principal } = useAuth();
  const { data: writer, isLoading } = useWriter(
    isAuthenticated ? (principal ?? null) : null,
  );
  const { data: articles = [] } = useWriterArticles(
    writer?.id ?? null,
    50n,
    0n,
  );
  const { data: revenue = [] } = useWriterRevenue(writer?.id ?? null);
  const { data: totalEarnings = 0 } = useTotalWriterEarnings(
    writer?.id ?? null,
  );
  const { data: pendingComments = [] } = usePendingComments(writer?.id ?? null);
  const deleteArticle = useDeleteArticle();
  const approveComment = useApproveComment();
  const rejectComment = useRejectComment();
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);

  if (!isAuthenticated) {
    return (
      <>
        <SEOMeta title="Writer Dashboard" />
        <EmptyState
          icon={<LogIn className="h-8 w-8" />}
          title="Sign in to access your dashboard"
          description="Track your articles, views, and revenue from one place."
          action={
            <Button onClick={login} data-ocid="dashboard.login.button">
              <LogIn className="h-4 w-4 mr-2" />
              Sign In
            </Button>
          }
        />
      </>
    );
  }

  if (isLoading) return <LoadingSpinner text="Loading dashboard…" />;

  if (!writer) {
    return (
      <>
        <SEOMeta title="Writer Dashboard" />
        <EmptyState
          icon={<PenLine className="h-8 w-8" />}
          title="You're not a writer yet"
          description="Register as a writer to publish stories and earn revenue."
          action={
            <Button data-ocid="dashboard.register.button">
              <PenLine className="h-4 w-4 mr-2" />
              Register as Writer
            </Button>
          }
        />
      </>
    );
  }

  const publishedCount = articles.filter(
    (a) => a.status === ArticleStatus.Published,
  ).length;
  const totalViews = articles.reduce((sum, a) => sum + Number(a.viewCount), 0);
  const chartData = groupRevenueByMonth(revenue);
  const estimatedPayout = (totalEarnings * 0.3).toFixed(2);

  const confirmDelete = () => {
    if (!deleteTarget) return;
    deleteArticle.mutate(deleteTarget, {
      onSuccess: () => {
        toast.success("Article deleted");
        setDeleteTarget(null);
      },
      onError: () => toast.error("Failed to delete"),
    });
  };

  return (
    <>
      <SEOMeta title="Writer Dashboard — Narrist" />
      <div data-ocid="writer.dashboard.page">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="headline-md">Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Welcome back,{" "}
              <span className="font-medium text-foreground">
                {writer.displayName}
              </span>
            </p>
          </div>
          <Button asChild data-ocid="dashboard.write.button">
            <Link to="/write">
              <PenLine className="h-4 w-4 mr-2" />
              New Article
            </Link>
          </Button>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "Total Articles",
              value: Number(writer.articleCount),
              icon: BookOpen,
              ocid: "dashboard.stats.articles",
            },
            {
              label: "Published",
              value: publishedCount,
              icon: TrendingUp,
              ocid: "dashboard.stats.published",
            },
            {
              label: "Total Views",
              value: totalViews.toLocaleString(),
              icon: Eye,
              ocid: "dashboard.stats.views",
            },
            {
              label: "Earnings",
              value: `$${totalEarnings.toFixed(2)}`,
              icon: DollarSign,
              ocid: "dashboard.stats.earnings",
              accent: true,
            },
          ].map(({ label, value, icon: Icon, ocid, accent }) => (
            <Card key={label} data-ocid={ocid}>
              <CardHeader className="pb-1 pt-4 px-4">
                <CardTitle className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                  <Icon
                    className={`h-3.5 w-3.5 ${accent ? "text-accent" : ""}`}
                  />
                  {label}
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-4 px-4">
                <p
                  className={`text-2xl font-bold ${accent ? "text-accent" : "text-foreground"}`}
                >
                  {value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="articles" data-ocid="dashboard.tabs">
          <TabsList className="mb-6">
            <TabsTrigger value="articles" data-ocid="dashboard.tab.articles">
              <BookOpen className="h-4 w-4 mr-1.5" />
              My Articles
            </TabsTrigger>
            <TabsTrigger value="write" data-ocid="dashboard.tab.write">
              <PenLine className="h-4 w-4 mr-1.5" />
              Write New
            </TabsTrigger>
            <TabsTrigger value="earnings" data-ocid="dashboard.tab.earnings">
              <DollarSign className="h-4 w-4 mr-1.5" />
              Earnings
            </TabsTrigger>
            <TabsTrigger value="settings" data-ocid="dashboard.tab.settings">
              <Settings className="h-4 w-4 mr-1.5" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Articles tab */}
          <TabsContent value="articles" data-ocid="dashboard.articles.panel">
            {articles.length > 0 ? (
              <div className="space-y-3">
                {articles.map((article, i) => (
                  <ArticleRow
                    key={article.id.toString()}
                    article={article}
                    index={i}
                    onDelete={setDeleteTarget}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<BookOpen className="h-8 w-8" />}
                title="No articles yet"
                description="Start writing your first story to build your audience."
                action={
                  <Button asChild data-ocid="dashboard.write.first.button">
                    <Link to="/write">Write Your First Story</Link>
                  </Button>
                }
                data-ocid="dashboard.articles.empty_state"
              />
            )}

            {/* Comment moderation */}
            {pendingComments.length > 0 && (
              <div className="mt-10">
                <Separator className="mb-6" />
                <h2 className="headline-display text-lg font-bold mb-4 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  Pending Comments ({pendingComments.length})
                </h2>
                <div className="space-y-3">
                  {pendingComments.map((comment, i) => (
                    <div
                      key={comment.id.toString()}
                      className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg"
                      data-ocid={`dashboard.comment.item.${i + 1}`}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {comment.authorName}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {comment.body}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(comment.createdAt)}
                        </p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-primary border-primary/40 hover:bg-primary/10"
                          data-ocid={`dashboard.approve_comment.button.${i + 1}`}
                          onClick={() =>
                            approveComment.mutate(comment.id, {
                              onSuccess: () =>
                                toast.success("Comment approved"),
                            })
                          }
                        >
                          <CheckCircle className="h-3.5 w-3.5 mr-1" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          data-ocid={`dashboard.reject_comment.button.${i + 1}`}
                          onClick={() =>
                            rejectComment.mutate(comment.id, {
                              onSuccess: () =>
                                toast.success("Comment rejected"),
                            })
                          }
                        >
                          <XCircle className="h-3.5 w-3.5 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          {/* Write New tab */}
          <TabsContent value="write" data-ocid="dashboard.write.panel">
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <PenLine className="h-8 w-8 text-primary" />
              </div>
              <h2 className="headline-display text-xl font-bold">
                Ready to write?
              </h2>
              <p className="text-muted-foreground text-center max-w-md">
                Open the full article editor with rich text formatting, SEO
                settings, and more.
              </p>
              <Button
                size="lg"
                asChild
                data-ocid="dashboard.open_editor.button"
              >
                <Link to="/write">
                  <PenLine className="h-4 w-4 mr-2" />
                  Open Article Editor
                </Link>
              </Button>
            </div>
          </TabsContent>

          {/* Earnings tab */}
          <TabsContent value="earnings" data-ocid="dashboard.earnings.panel">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="md:col-span-1">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-muted-foreground font-medium flex items-center gap-1.5">
                    <DollarSign className="h-4 w-4 text-accent" />
                    Total Earnings (30%)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-accent">
                    ${totalEarnings.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Your 30% writer share of ad revenue
                  </p>
                </CardContent>
              </Card>
              <Card className="md:col-span-1">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-muted-foreground font-medium flex items-center gap-1.5">
                    <TrendingUp className="h-4 w-4" />
                    Est. Next Payout
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">
                    ${estimatedPayout}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Based on current month
                  </p>
                </CardContent>
              </Card>
              <Card className="md:col-span-1">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-muted-foreground font-medium flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" />
                    Revenue Entries
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">
                    {revenue.length}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Across all articles
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Bar chart */}
            {chartData.length > 0 && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="text-base">
                    Monthly Earnings Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart
                      data={chartData}
                      margin={{ top: 4, right: 16, bottom: 4, left: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        className="stroke-border"
                      />
                      <XAxis
                        dataKey="month"
                        tick={{ fontSize: 12 }}
                        className="fill-muted-foreground"
                      />
                      <YAxis
                        tick={{ fontSize: 12 }}
                        tickFormatter={(v) => `$${v}`}
                        className="fill-muted-foreground"
                      />
                      <Tooltip
                        formatter={(v: number) => [
                          `$${v.toFixed(2)}`,
                          "Earnings",
                        ]}
                        contentStyle={{
                          borderRadius: "8px",
                          border: "1px solid var(--border)",
                          background: "var(--card)",
                          color: "var(--foreground)",
                        }}
                      />
                      <Bar
                        dataKey="amount"
                        radius={[4, 4, 0, 0]}
                        className="fill-primary"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            )}

            {/* Revenue entries table */}
            {revenue.length > 0 ? (
              <div>
                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
                  Revenue Entries
                </h3>
                <div className="space-y-2">
                  {revenue.map((entry, i) => (
                    <div
                      key={entry.id.toString()}
                      className="flex items-center justify-between p-3 bg-card border border-border rounded-lg text-sm"
                      data-ocid={`dashboard.revenue.item.${i + 1}`}
                    >
                      <div>
                        <p className="font-medium text-foreground">
                          {entry.period}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Ad revenue: ${entry.adRevenue.toFixed(2)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-accent">
                          +${entry.writerShare.toFixed(2)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          your share
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <EmptyState
                icon={<DollarSign className="h-8 w-8" />}
                title="No earnings yet"
                description="Earnings will appear here as your articles generate ad revenue."
                data-ocid="dashboard.earnings.empty_state"
              />
            )}
          </TabsContent>

          {/* Settings tab */}
          <TabsContent value="settings">
            <SettingsTab writer={writer} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Delete confirm dialog */}
      <Dialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <DialogContent data-ocid="dashboard.delete.dialog">
          <DialogHeader>
            <DialogTitle>Delete Article</DialogTitle>
            <DialogDescription>
              This action is permanent. The article and all its data will be
              removed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="dashboard.delete.cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmDelete}
              disabled={deleteArticle.isPending}
              data-ocid="dashboard.delete.confirm_button"
            >
              {deleteArticle.isPending ? "Deleting…" : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
