import { c as createLucideIcon, g as useParams, v as useAuth, o as useWriterByUsername, w as useWriterArticles, x as useReader, y as useFollowWriter, j as jsxRuntimeExports, f as Button, B as BookOpen, n as LoadingSpinner, S as Skeleton, z as Twitter, D as Linkedin } from "./index-BrD19OE-.js";
import { B as Badge } from "./badge-BbQMxBAa.js";
import { u as ue } from "./index-C2LLrW72.js";
import { A as ArticleCard } from "./ArticleCard-CBrtYjrs.js";
import { E as EmptyState, S as SEOMeta } from "./EmptyState-DS_bUShc.js";
import { G as Globe } from "./globe-CinJkkSU.js";
import "./eye-BLC3WKSN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }],
  ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }],
  ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }]
];
const Instagram = createLucideIcon("instagram", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserPlus = createLucideIcon("user-plus", __iconNode);
function SocialIcon({ platform }) {
  const p = platform.toLowerCase();
  if (p === "twitter" || p === "x") return /* @__PURE__ */ jsxRuntimeExports.jsx(Twitter, { className: "h-4 w-4" });
  if (p === "linkedin") return /* @__PURE__ */ jsxRuntimeExports.jsx(Linkedin, { className: "h-4 w-4" });
  if (p === "instagram") return /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { className: "h-4 w-4" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { className: "h-4 w-4" });
}
function WriterProfileSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl p-8 mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-24 rounded-full flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-48" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full max-w-md" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4 max-w-sm" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6", children: Array.from({ length: 6 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders have no identity
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-xl" }, i)
    )) })
  ] });
}
function WriterProfilePage() {
  var _a;
  const { username } = useParams({ from: "/writer/$username" });
  const { isAuthenticated, principal } = useAuth();
  const { data: writer, isLoading } = useWriterByUsername(username);
  const { data: articles, isLoading: articlesLoading } = useWriterArticles(
    (writer == null ? void 0 : writer.id) ?? null,
    20n,
    0n
  );
  const { data: reader } = useReader(
    isAuthenticated ? principal ?? null : null
  );
  const followWriter = useFollowWriter();
  const isFollowing = (_a = reader == null ? void 0 : reader.followedWriters) == null ? void 0 : _a.some(
    (id) => {
      var _a2;
      return id.toString() === ((_a2 = writer == null ? void 0 : writer.id) == null ? void 0 : _a2.toString());
    }
  );
  const handleFollow = () => {
    if (!isAuthenticated || !principal || !writer) {
      ue.error("Sign in to follow writers");
      return;
    }
    followWriter.mutate(
      { principal, writerId: writer.id },
      {
        onSuccess: () => ue.success(`Following ${writer.displayName}`),
        onError: () => ue.error("Could not follow writer")
      }
    );
  };
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(WriterProfileSkeleton, {});
  if (!writer) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        title: "Writer not found",
        description: "This writer profile doesn't exist or may have been removed.",
        action: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "outline", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", children: "Back to Home" }) })
      }
    );
  }
  const publishedArticles = (articles == null ? void 0 : articles.filter((a) => a.status === "Published")) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: `${writer.displayName} — Narrist`,
        description: writer.bio ?? `Read articles by ${writer.displayName} on Narrist.`,
        ogImage: writer.profilePhoto
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "writer.profile.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-gradient-to-br from-card to-muted/30 border border-border rounded-2xl overflow-hidden mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 opacity-5 pointer-events-none select-none", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-0 right-0 w-72 h-72 bg-primary rounded-full translate-x-1/3 -translate-y-1/3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 w-48 h-48 bg-accent rounded-full -translate-x-1/3 translate-y-1/3" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative p-6 md:p-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-24 w-24 md:h-28 md:w-28 rounded-full bg-primary/10 border-4 border-background shadow-lg flex items-center justify-center overflow-hidden", children: writer.profilePhoto ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: writer.profilePhoto,
                alt: writer.displayName,
                className: "h-full w-full object-cover"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "headline-display text-3xl font-bold text-primary", children: writer.displayName.charAt(0).toUpperCase() }) }),
            writer.verified && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute -bottom-1 -right-1 bg-background rounded-full p-0.5",
                title: "Verified writer",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 text-primary" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-4 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "headline-display text-2xl md:text-3xl font-bold text-foreground", children: writer.displayName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-metadata mt-0.5", children: [
                  "@",
                  writer.username
                ] })
              ] }),
              !isFollowing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleFollow,
                  disabled: followWriter.isPending,
                  "data-ocid": "writer.follow.button",
                  size: "sm",
                  className: "gap-1.5",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-4 w-4" }),
                    "Follow"
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "secondary",
                  className: "px-3 py-1.5",
                  "data-ocid": "writer.following.badge",
                  children: "Following"
                }
              )
            ] }),
            writer.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-foreground leading-relaxed mb-4 max-w-2xl", children: writer.bio }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 items-center mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center gap-1.5 text-sm",
                  "data-ocid": "writer.stat.articles",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: publishedArticles.length }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                      "article",
                      publishedArticles.length !== 1 ? "s" : ""
                    ] })
                  ]
                }
              ),
              writer.totalEarnings > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Earnings:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-accent", children: [
                  "$",
                  writer.totalEarnings.toFixed(2)
                ] })
              ] })
            ] }),
            writer.categories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mb-3", children: writer.categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: cat }, cat)) }),
            writer.socialLinks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 mt-2", children: writer.socialLinks.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: link.url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-muted-foreground hover:text-primary transition-colors p-1.5 rounded-md hover:bg-muted",
                "aria-label": link.platform,
                "data-ocid": `writer.social.${link.platform.toLowerCase()}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SocialIcon, { platform: link.platform })
              },
              link.url
            )) })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "headline-display text-xl font-bold", children: [
            "Articles by ",
            writer.displayName
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
            publishedArticles.length,
            " published"
          ] })
        ] }),
        articlesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { text: "Loading articles…" }) : publishedArticles.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6",
            "data-ocid": "writer.articles.list",
            children: publishedArticles.map((article, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              ArticleCard,
              {
                article,
                variant: "default",
                index: i
              },
              article.id.toString()
            ))
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8" }),
            title: "No articles published yet",
            description: `${writer.displayName} hasn't published any stories yet. Check back soon!`
          }
        )
      ] })
    ] })
  ] });
}
export {
  WriterProfilePage as default
};
