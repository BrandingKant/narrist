import { c as createLucideIcon, g as useParams, h as useArticleBySlug, i as useApprovedComments, k as useArticlesByCategory, l as useIncrementViewCount, r as reactExports, m as useAddComment, j as jsxRuntimeExports, n as LoadingSpinner, L as Link, C as CategoryBadge, A as AdSlot, e as AdSlotPosition, o as useWriterByUsername } from "./index-BrD19OE-.js";
import { C as Clock, A as ArticleCard } from "./ArticleCard-CBrtYjrs.js";
import { E as EmptyState, S as SEOMeta } from "./EmptyState-DS_bUShc.js";
import { H as House } from "./house-CwY3jJQi.js";
import { E as Eye } from "./eye-BLC3WKSN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ]
];
const ThumbsUp = createLucideIcon("thumbs-up", __iconNode);
const REACTIONS = [
  { emoji: "👍", label: "Like" },
  { emoji: "❤️", label: "Love" },
  { emoji: "😂", label: "Haha" },
  { emoji: "😮", label: "Wow" },
  { emoji: "😢", label: "Sad" }
];
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function ArticleBody({ html }) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = html;
    }
  }, [html]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref,
      className: "prose-article prose max-w-none dark:prose-invert",
      "data-ocid": "article.body"
    }
  );
}
function ArticleStructuredData({ data }) {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (ref.current) {
      ref.current.textContent = JSON.stringify(data);
    }
  }, [data]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("script", { ref, type: "application/ld+json" });
}
function getReactionsKey(articleId) {
  return `narrist_reactions_${articleId.toString()}`;
}
function loadReactions(articleId) {
  try {
    const raw = localStorage.getItem(getReactionsKey(articleId));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function saveReactions(articleId, reactions) {
  localStorage.setItem(getReactionsKey(articleId), JSON.stringify(reactions));
}
function CommentItem({ comment, index, replies }) {
  var _a;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "border border-border rounded-lg p-4 bg-card",
      "data-ocid": `article.comment.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary", children: ((_a = comment.authorName[0]) == null ? void 0 : _a.toUpperCase()) ?? "?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground", children: comment.authorName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-auto", children: formatDate(comment.createdAt) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: comment.body }),
        replies.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 pl-4 border-l-2 border-border space-y-3", children: replies.map((reply, ri) => {
          var _a2;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `article.comment.reply.${index + 1}.${ri + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold text-accent-foreground", children: ((_a2 = reply.authorName[0]) == null ? void 0 : _a2.toUpperCase()) ?? "?" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-xs text-foreground", children: reply.authorName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-auto", children: formatDate(reply.createdAt) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground leading-relaxed", children: reply.body })
              ]
            },
            reply.id.toString()
          );
        }) })
      ]
    }
  );
}
function ArticlePage() {
  const { slug } = useParams({ from: "/article/$slug" });
  const { data: article, isLoading } = useArticleBySlug(slug);
  const { data: comments } = useApprovedComments((article == null ? void 0 : article.id) ?? null);
  const { data: relatedArticles } = useArticlesByCategory(
    (article == null ? void 0 : article.category) ?? "",
    4n,
    0n
  );
  const incrementView = useIncrementViewCount();
  const { mutate: doIncrementView } = incrementView;
  reactExports.useEffect(() => {
    if ((article == null ? void 0 : article.id) !== void 0) {
      doIncrementView(article.id);
    }
  }, [article == null ? void 0 : article.id, doIncrementView]);
  const [reactions, setReactions] = reactExports.useState({});
  reactExports.useEffect(() => {
    if ((article == null ? void 0 : article.id) !== void 0) {
      setReactions(loadReactions(article.id));
    }
  }, [article == null ? void 0 : article.id]);
  function toggleReaction(emoji) {
    if (!(article == null ? void 0 : article.id)) return;
    const next = { ...reactions, [emoji]: !reactions[emoji] };
    setReactions(next);
    saveReactions(article.id, next);
  }
  const [commentName, setCommentName] = reactExports.useState("");
  const [commentBody, setCommentBody] = reactExports.useState("");
  const [commentSubmitted, setCommentSubmitted] = reactExports.useState(false);
  const addComment = useAddComment();
  function handleCommentSubmit(e) {
    e.preventDefault();
    if (!(article == null ? void 0 : article.id) || !commentName.trim() || !commentBody.trim()) return;
    addComment.mutate(
      {
        articleId: article.id,
        authorId: null,
        authorName: commentName.trim(),
        body: commentBody.trim(),
        parentId: null
      },
      {
        onSuccess: () => {
          setCommentName("");
          setCommentBody("");
          setCommentSubmitted(true);
        }
      }
    );
  }
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { text: "Loading article…" });
  if (!article) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        title: "Article not found",
        description: "This story may have been removed or the link is incorrect."
      }
    );
  }
  const topComments = (comments ?? []).filter((c) => !c.parentId);
  const getReplies = (parentId) => (comments ?? []).filter(
    (c) => c.parentId !== void 0 && c.parentId === parentId
  );
  const related = (relatedArticles ?? []).filter((a) => a.id !== article.id).slice(0, 3);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.featuredImage ?? article.ogImage,
    datePublished: article.publishedAt ? new Date(Number(article.publishedAt) / 1e6).toISOString() : void 0,
    dateModified: new Date(Number(article.updatedAt) / 1e6).toISOString(),
    author: {
      "@type": "Person",
      name: article.authorId.toString()
    },
    publisher: {
      "@type": "Organization",
      name: "Narrist",
      logo: { "@type": "ImageObject", url: "/favicon.ico" }
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.seoMeta.canonicalUrl ?? window.location.href
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: article.seoMeta.title || article.title,
        description: article.seoMeta.description || article.excerpt,
        keywords: article.seoMeta.keywords,
        ogImage: article.ogImage ?? article.featuredImage,
        ogType: "article",
        canonicalUrl: article.seoMeta.canonicalUrl ?? window.location.href,
        publishedAt: article.publishedAt ? new Date(Number(article.publishedAt) / 1e6).toISOString() : void 0,
        modifiedAt: new Date(
          Number(article.updatedAt) / 1e6
        ).toISOString()
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleStructuredData, { data: structuredData }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4", "data-ocid": "article.page", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "nav",
          {
            className: "flex items-center gap-1.5 text-sm text-muted-foreground mb-6",
            "aria-label": "Breadcrumb",
            "data-ocid": "article.breadcrumb",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/",
                  className: "flex items-center gap-1 hover:text-foreground transition-colors",
                  "data-ocid": "article.breadcrumb.home_link",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "h-3.5 w-3.5" }),
                    "Home"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/category/$slug",
                  params: { slug: article.category.toLowerCase() },
                  className: "hover:text-foreground transition-colors",
                  "data-ocid": "article.breadcrumb.category_link",
                  children: article.category
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground truncate max-w-[180px]", children: article.title })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                CategoryBadge,
                {
                  category: article.category,
                  slug: article.category.toLowerCase()
                }
              ),
              article.tags.slice(0, 3).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "text-xs text-muted-foreground border border-border rounded-full px-2 py-0.5",
                  children: [
                    "#",
                    tag
                  ]
                },
                tag
              ))
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "headline-lg mb-4", children: article.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground leading-relaxed mb-6", children: article.excerpt }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 text-metadata pb-6 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-4 w-4" }),
                formatDate(article.publishedAt ?? article.createdAt)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4" }),
                Number(article.readTimeMinutes),
                " min read"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4" }),
                Number(article.viewCount).toLocaleString(),
                " views"
              ] })
            ] })
          ] }),
          article.featuredImage && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/9] overflow-hidden rounded-xl mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: article.featuredImage,
              alt: article.title,
              className: "w-full h-full object-cover"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            AdSlot,
            {
              position: AdSlotPosition.InlineTop,
              className: "my-6 flex justify-center"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleBody, { html: article.body }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 my-8 p-4 bg-muted/30 rounded-xl border border-border",
              "data-ocid": "article.reactions",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground font-medium mr-1 flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ThumbsUp, { className: "h-4 w-4" }),
                  " React:"
                ] }),
                REACTIONS.map(({ emoji, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleReaction(emoji),
                    "aria-label": label,
                    "aria-pressed": !!reactions[emoji],
                    "data-ocid": `article.reaction.${label.toLowerCase()}`,
                    className: `text-xl rounded-full px-3 py-1.5 transition-smooth border ${reactions[emoji] ? "bg-primary/10 border-primary/40 scale-110 shadow" : "bg-background border-border hover:bg-muted"}`,
                    children: emoji
                  },
                  emoji
                ))
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            AdSlot,
            {
              position: AdSlotPosition.InlineBottom,
              className: "my-8 flex justify-center"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "mt-10 border-t border-border pt-8",
            "data-ocid": "article.comments.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "headline-md mb-6", children: topComments.length > 0 ? `${topComments.length} Comment${topComments.length !== 1 ? "s" : ""}` : "Comments" }),
              topComments.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4 mb-8", children: topComments.map((comment, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                CommentItem,
                {
                  comment,
                  index: i,
                  replies: getReplies(comment.id)
                },
                comment.id.toString()
              )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-8", children: "No comments yet. Be the first to share your thoughts!" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-card border border-border rounded-xl p-6",
                  "data-ocid": "article.comment.form",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-4 font-display", children: "Leave a comment" }),
                    commentSubmitted ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "text-sm text-muted-foreground bg-muted/40 rounded-lg px-4 py-3",
                        "data-ocid": "article.comment.success_state",
                        children: "✅ Your comment has been submitted and is pending moderation."
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCommentSubmit, className: "space-y-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "label",
                          {
                            htmlFor: "comment-name",
                            className: "block text-sm font-medium text-foreground mb-1",
                            children: "Your name"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            id: "comment-name",
                            type: "text",
                            value: commentName,
                            onChange: (e) => setCommentName(e.target.value),
                            placeholder: "Jane Doe",
                            required: true,
                            maxLength: 80,
                            className: "w-full px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring",
                            "data-ocid": "article.comment.name_input"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "label",
                          {
                            htmlFor: "comment-body",
                            className: "block text-sm font-medium text-foreground mb-1",
                            children: "Comment"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "textarea",
                          {
                            id: "comment-body",
                            value: commentBody,
                            onChange: (e) => setCommentBody(e.target.value),
                            placeholder: "Share your thoughts…",
                            required: true,
                            minLength: 5,
                            maxLength: 1e3,
                            rows: 4,
                            className: "w-full px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none",
                            "data-ocid": "article.comment.body_textarea"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "submit",
                          disabled: addComment.isPending || !commentName.trim() || !commentBody.trim(),
                          className: "px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed",
                          "data-ocid": "article.comment.submit_button",
                          children: addComment.isPending ? "Posting…" : "Post comment"
                        }
                      ),
                      addComment.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-sm text-destructive",
                          "data-ocid": "article.comment.error_state",
                          children: "Failed to post comment. Please try again."
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "mt-12 border-t border-border pt-8",
            "data-ocid": "article.related.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "headline-md mb-6", children: [
                "More in ",
                article.category
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: related.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ArticleCard,
                {
                  article: a,
                  variant: "default",
                  index: i
                },
                a.id.toString()
              )) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:block w-72 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-24 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AuthorCard, { authorId: article.authorId.toString() }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AdSlot,
          {
            position: AdSlotPosition.Sidebar,
            className: "flex justify-center"
          }
        )
      ] }) })
    ] }) })
  ] });
}
function AuthorCard({ authorId }) {
  var _a;
  const { data: writer } = useWriterByUsername(authorId);
  if (!writer) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl p-5",
        "data-ocid": "article.author.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-3", children: "Written by" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm", children: "N" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: "Narrist Writer" }) })
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-xl p-5",
      "data-ocid": "article.author.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-3", children: "Written by" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
          writer.profilePhoto ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: writer.profilePhoto,
              alt: writer.displayName,
              className: "w-10 h-10 rounded-full object-cover"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm", children: ((_a = writer.displayName[0]) == null ? void 0 : _a.toUpperCase()) ?? "W" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: writer.displayName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "@",
              writer.username
            ] })
          ] })
        ] }),
        writer.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-3", children: writer.bio }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/writer/$username",
            params: { username: writer.username },
            className: "text-xs font-semibold text-primary hover:underline",
            "data-ocid": "article.author.profile_link",
            children: "View profile →"
          }
        )
      ]
    }
  );
}
export {
  ArticlePage as default
};
