import { Link, useParams } from "@tanstack/react-router";
import { Calendar, Clock, Eye, Home, ThumbsUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import AdSlot from "../components/AdSlot/AdSlot";
import ArticleCard from "../components/ArticleCard/ArticleCard";
import SEOMeta from "../components/SEO/SEOMeta";
import CategoryBadge from "../components/ui/CategoryBadge";
import EmptyState from "../components/ui/EmptyState";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import {
  useAddComment,
  useApprovedComments,
  useArticleBySlug,
  useArticlesByCategory,
  useIncrementViewCount,
  useWriterByUsername,
} from "../hooks/useBackend";
import type { ArticleId, Comment } from "../types";
import { AdSlotPosition } from "../types";

const REACTIONS = [
  { emoji: "👍", label: "Like" },
  { emoji: "❤️", label: "Love" },
  { emoji: "😂", label: "Haha" },
  { emoji: "😮", label: "Wow" },
  { emoji: "😢", label: "Sad" },
] as const;

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function ArticleBody({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = html;
    }
  }, [html]);
  return (
    <div
      ref={ref}
      className="prose-article prose max-w-none dark:prose-invert"
      data-ocid="article.body"
    />
  );
}

interface ArticleStructuredDataProps {
  data: Record<string, unknown>;
}

function ArticleStructuredData({ data }: ArticleStructuredDataProps) {
  const ref = useRef<HTMLScriptElement>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = JSON.stringify(data);
    }
  }, [data]);
  return <script ref={ref} type="application/ld+json" />;
}

function getReactionsKey(articleId: ArticleId) {
  return `narrist_reactions_${articleId.toString()}`;
}

function loadReactions(articleId: ArticleId): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(getReactionsKey(articleId));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveReactions(
  articleId: ArticleId,
  reactions: Record<string, boolean>,
) {
  localStorage.setItem(getReactionsKey(articleId), JSON.stringify(reactions));
}

interface CommentItemProps {
  comment: Comment;
  index: number;
  replies: Comment[];
}

function CommentItem({ comment, index, replies }: CommentItemProps) {
  return (
    <div
      className="border border-border rounded-lg p-4 bg-card"
      data-ocid={`article.comment.item.${index + 1}`}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
          {comment.authorName[0]?.toUpperCase() ?? "?"}
        </div>
        <span className="font-semibold text-sm text-foreground">
          {comment.authorName}
        </span>
        <span className="text-xs text-muted-foreground ml-auto">
          {formatDate(comment.createdAt)}
        </span>
      </div>
      <p className="text-sm text-foreground leading-relaxed">{comment.body}</p>
      {replies.length > 0 && (
        <div className="mt-3 pl-4 border-l-2 border-border space-y-3">
          {replies.map((reply, ri) => (
            <div
              key={reply.id.toString()}
              data-ocid={`article.comment.reply.${index + 1}.${ri + 1}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold text-accent-foreground">
                  {reply.authorName[0]?.toUpperCase() ?? "?"}
                </div>
                <span className="font-semibold text-xs text-foreground">
                  {reply.authorName}
                </span>
                <span className="text-xs text-muted-foreground ml-auto">
                  {formatDate(reply.createdAt)}
                </span>
              </div>
              <p className="text-xs text-foreground leading-relaxed">
                {reply.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ArticlePage() {
  const { slug } = useParams({ from: "/article/$slug" });
  const { data: article, isLoading } = useArticleBySlug(slug);
  const { data: comments } = useApprovedComments(article?.id ?? null);
  const { data: relatedArticles } = useArticlesByCategory(
    article?.category ?? "",
    4n,
    0n,
  );

  const incrementView = useIncrementViewCount();
  const { mutate: doIncrementView } = incrementView;
  useEffect(() => {
    if (article?.id !== undefined) {
      doIncrementView(article.id);
    }
  }, [article?.id, doIncrementView]);

  // Reactions (client-side localStorage)
  const [reactions, setReactions] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (article?.id !== undefined) {
      setReactions(loadReactions(article.id));
    }
  }, [article?.id]);

  function toggleReaction(emoji: string) {
    if (!article?.id) return;
    const next = { ...reactions, [emoji]: !reactions[emoji] };
    setReactions(next);
    saveReactions(article.id, next);
  }

  // Comment form
  const [commentName, setCommentName] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [commentSubmitted, setCommentSubmitted] = useState(false);
  const addComment = useAddComment();

  function handleCommentSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!article?.id || !commentName.trim() || !commentBody.trim()) return;
    addComment.mutate(
      {
        articleId: article.id,
        authorId: null,
        authorName: commentName.trim(),
        body: commentBody.trim(),
        parentId: null,
      },
      {
        onSuccess: () => {
          setCommentName("");
          setCommentBody("");
          setCommentSubmitted(true);
        },
      },
    );
  }

  if (isLoading) return <LoadingSpinner text="Loading article…" />;

  if (!article) {
    return (
      <EmptyState
        title="Article not found"
        description="This story may have been removed or the link is incorrect."
      />
    );
  }

  // Split top-level comments and replies
  const topComments = (comments ?? []).filter((c) => !c.parentId);
  const getReplies = (parentId: bigint) =>
    (comments ?? []).filter(
      (c) => c.parentId !== undefined && c.parentId === parentId,
    );

  // Related = same category, exclude current
  const related = (relatedArticles ?? [])
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  // Schema.org structured data
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.featuredImage ?? article.ogImage,
    datePublished: article.publishedAt
      ? new Date(Number(article.publishedAt) / 1_000_000).toISOString()
      : undefined,
    dateModified: new Date(Number(article.updatedAt) / 1_000_000).toISOString(),
    author: {
      "@type": "Person",
      name: article.authorId.toString(),
    },
    publisher: {
      "@type": "Organization",
      name: "Narrist",
      logo: { "@type": "ImageObject", url: "/favicon.ico" },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.seoMeta.canonicalUrl ?? window.location.href,
    },
  };

  return (
    <>
      <SEOMeta
        title={article.seoMeta.title || article.title}
        description={article.seoMeta.description || article.excerpt}
        keywords={article.seoMeta.keywords}
        ogImage={article.ogImage ?? article.featuredImage}
        ogType="article"
        canonicalUrl={article.seoMeta.canonicalUrl ?? window.location.href}
        publishedAt={
          article.publishedAt
            ? new Date(Number(article.publishedAt) / 1_000_000).toISOString()
            : undefined
        }
        modifiedAt={new Date(
          Number(article.updatedAt) / 1_000_000,
        ).toISOString()}
      />

      {/* Structured Data */}
      <ArticleStructuredData data={structuredData} />

      <div className="max-w-7xl mx-auto px-4" data-ocid="article.page">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main article column */}
          <main className="flex-1 min-w-0">
            {/* Breadcrumb */}
            <nav
              className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6"
              aria-label="Breadcrumb"
              data-ocid="article.breadcrumb"
            >
              <Link
                to="/"
                className="flex items-center gap-1 hover:text-foreground transition-colors"
                data-ocid="article.breadcrumb.home_link"
              >
                <Home className="h-3.5 w-3.5" />
                Home
              </Link>
              <span>/</span>
              <Link
                to="/category/$slug"
                params={{ slug: article.category.toLowerCase() }}
                className="hover:text-foreground transition-colors"
                data-ocid="article.breadcrumb.category_link"
              >
                {article.category}
              </Link>
              <span>/</span>
              <span className="text-foreground truncate max-w-[180px]">
                {article.title}
              </span>
            </nav>

            <article>
              {/* Header */}
              <header className="mb-8">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <CategoryBadge
                    category={article.category}
                    slug={article.category.toLowerCase()}
                  />
                  {article.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-muted-foreground border border-border rounded-full px-2 py-0.5"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <h1 className="headline-lg mb-4">{article.title}</h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-metadata pb-6 border-b border-border">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {formatDate(article.publishedAt ?? article.createdAt)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {Number(article.readTimeMinutes)} min read
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Eye className="h-4 w-4" />
                    {Number(article.viewCount).toLocaleString()} views
                  </span>
                </div>
              </header>

              {/* Featured image */}
              {article.featuredImage && (
                <div className="aspect-[16/9] overflow-hidden rounded-xl mb-8">
                  <img
                    src={article.featuredImage}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Inline top ad */}
              <AdSlot
                position={AdSlotPosition.InlineTop}
                className="my-6 flex justify-center"
              />

              {/* Article body */}
              <ArticleBody html={article.body} />

              {/* Reactions row */}
              <div
                className="flex items-center gap-2 my-8 p-4 bg-muted/30 rounded-xl border border-border"
                data-ocid="article.reactions"
              >
                <span className="text-sm text-muted-foreground font-medium mr-1 flex items-center gap-1">
                  <ThumbsUp className="h-4 w-4" /> React:
                </span>
                {REACTIONS.map(({ emoji, label }) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => toggleReaction(emoji)}
                    aria-label={label}
                    aria-pressed={!!reactions[emoji]}
                    data-ocid={`article.reaction.${label.toLowerCase()}`}
                    className={`text-xl rounded-full px-3 py-1.5 transition-smooth border ${
                      reactions[emoji]
                        ? "bg-primary/10 border-primary/40 scale-110 shadow"
                        : "bg-background border-border hover:bg-muted"
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              {/* Inline bottom ad */}
              <AdSlot
                position={AdSlotPosition.InlineBottom}
                className="my-8 flex justify-center"
              />
            </article>

            {/* Comments section */}
            <section
              className="mt-10 border-t border-border pt-8"
              data-ocid="article.comments.section"
            >
              <h2 className="headline-md mb-6">
                {topComments.length > 0
                  ? `${topComments.length} Comment${topComments.length !== 1 ? "s" : ""}`
                  : "Comments"}
              </h2>

              {topComments.length > 0 ? (
                <div className="space-y-4 mb-8">
                  {topComments.map((comment, i) => (
                    <CommentItem
                      key={comment.id.toString()}
                      comment={comment}
                      index={i}
                      replies={getReplies(comment.id)}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm mb-8">
                  No comments yet. Be the first to share your thoughts!
                </p>
              )}

              {/* Comment form */}
              <div
                className="bg-card border border-border rounded-xl p-6"
                data-ocid="article.comment.form"
              >
                <h3 className="font-semibold text-foreground mb-4 font-display">
                  Leave a comment
                </h3>
                {commentSubmitted ? (
                  <div
                    className="text-sm text-muted-foreground bg-muted/40 rounded-lg px-4 py-3"
                    data-ocid="article.comment.success_state"
                  >
                    ✅ Your comment has been submitted and is pending
                    moderation.
                  </div>
                ) : (
                  <form onSubmit={handleCommentSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="comment-name"
                        className="block text-sm font-medium text-foreground mb-1"
                      >
                        Your name
                      </label>
                      <input
                        id="comment-name"
                        type="text"
                        value={commentName}
                        onChange={(e) => setCommentName(e.target.value)}
                        placeholder="Jane Doe"
                        required
                        maxLength={80}
                        className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        data-ocid="article.comment.name_input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="comment-body"
                        className="block text-sm font-medium text-foreground mb-1"
                      >
                        Comment
                      </label>
                      <textarea
                        id="comment-body"
                        value={commentBody}
                        onChange={(e) => setCommentBody(e.target.value)}
                        placeholder="Share your thoughts…"
                        required
                        minLength={5}
                        maxLength={1000}
                        rows={4}
                        className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                        data-ocid="article.comment.body_textarea"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={
                        addComment.isPending ||
                        !commentName.trim() ||
                        !commentBody.trim()
                      }
                      className="px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                      data-ocid="article.comment.submit_button"
                    >
                      {addComment.isPending ? "Posting…" : "Post comment"}
                    </button>
                    {addComment.isError && (
                      <p
                        className="text-sm text-destructive"
                        data-ocid="article.comment.error_state"
                      >
                        Failed to post comment. Please try again.
                      </p>
                    )}
                  </form>
                )}
              </div>
            </section>

            {/* Related articles */}
            {related.length > 0 && (
              <section
                className="mt-12 border-t border-border pt-8"
                data-ocid="article.related.section"
              >
                <h2 className="headline-md mb-6">More in {article.category}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {related.map((a, i) => (
                    <ArticleCard
                      key={a.id.toString()}
                      article={a}
                      variant="default"
                      index={i}
                    />
                  ))}
                </div>
              </section>
            )}
          </main>

          {/* Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <AuthorCard authorId={article.authorId.toString()} />
              <AdSlot
                position={AdSlotPosition.Sidebar}
                className="flex justify-center"
              />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

function AuthorCard({ authorId }: { authorId: string }) {
  const { data: writer } = useWriterByUsername(authorId);

  if (!writer) {
    return (
      <div
        className="bg-card border border-border rounded-xl p-5"
        data-ocid="article.author.card"
      >
        <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-3">
          Written by
        </p>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
            N
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground">
              Narrist Writer
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-card border border-border rounded-xl p-5"
      data-ocid="article.author.card"
    >
      <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-3">
        Written by
      </p>
      <div className="flex items-center gap-3 mb-3">
        {writer.profilePhoto ? (
          <img
            src={writer.profilePhoto}
            alt={writer.displayName}
            className="w-10 h-10 rounded-full object-cover"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
            {writer.displayName[0]?.toUpperCase() ?? "W"}
          </div>
        )}
        <div>
          <p className="font-semibold text-sm text-foreground">
            {writer.displayName}
          </p>
          <p className="text-xs text-muted-foreground">@{writer.username}</p>
        </div>
      </div>
      {writer.bio && (
        <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-3">
          {writer.bio}
        </p>
      )}
      <Link
        to="/writer/$username"
        params={{ username: writer.username }}
        className="text-xs font-semibold text-primary hover:underline"
        data-ocid="article.author.profile_link"
      >
        View profile →
      </Link>
    </div>
  );
}
