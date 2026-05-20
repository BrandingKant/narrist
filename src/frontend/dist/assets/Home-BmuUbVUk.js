import { c as createLucideIcon, R as React, u as useFeaturedArticles, a as useLatestArticles, b as useCategories, d as useWriters, j as jsxRuntimeExports, A as AdSlot, e as AdSlotPosition, B as BookOpen, f as Button, L as Link, P as PenLine, C as CategoryBadge, S as Skeleton, T as TrendingUp, U as Users } from "./index-BrD19OE-.js";
import { B as Badge } from "./badge-BbQMxBAa.js";
import { A as ArticleCard } from "./ArticleCard-CBrtYjrs.js";
import { S as SEOMeta, E as EmptyState } from "./EmptyState-DS_bUShc.js";
import { m as motion } from "./proxy-CjYntwvV.js";
import { S as Sparkles } from "./sparkles-BmX2DVS3.js";
import "./eye-BLC3WKSN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode);
function FeaturedSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[4/3] rounded-xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[16/9] rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[16/9] rounded-xl" })
    ] })
  ] });
}
function LatestSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6", children: Array.from({ length: 6 }).map((_, i) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[16/9] rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/3 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-4/5 rounded" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2 rounded" })
    ] }, i)
  )) });
}
const FALLBACK_CATEGORIES = [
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
  "Education"
].map((n, i) => ({
  id: BigInt(i),
  name: n,
  slug: n.toLowerCase(),
  description: void 0
}));
function CategoryNav({ categories }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      className: "mb-10 rounded-2xl bg-muted/30 border border-border p-6",
      "data-ocid": "home.categories.section",
      "aria-label": "Browse categories",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold uppercase tracking-wider text-muted-foreground", children: "Browse by Category" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: categories.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.9 },
            animate: { opacity: 1, scale: 1 },
            transition: { delay: i * 0.04, duration: 0.2 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              CategoryBadge,
              {
                category: cat.name,
                slug: cat.slug,
                "data-ocid": `home.category.tab.${i + 1}`
              }
            )
          },
          cat.id.toString()
        )) })
      ]
    }
  );
}
function SidebarPopularWriters({ writers }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm uppercase tracking-wider text-muted-foreground", children: "Popular Writers" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", children: writers.slice(0, 5).map((w, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/writer/$username",
        params: { username: w.username },
        className: "flex items-center gap-3 group",
        "data-ocid": `home.sidebar.writer.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center flex-shrink-0 text-xs font-bold text-primary", children: w.displayName.charAt(0).toUpperCase() }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground group-hover:text-primary transition-colors truncate", children: w.displayName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
              "@",
              w.username
            ] })
          ] })
        ]
      }
    ) }, w.id.toString())) })
  ] });
}
function SidebarTrendingCategories({
  categories
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-primary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm uppercase tracking-wider text-muted-foreground", children: "Trending Topics" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: categories.slice(0, 7).map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/category/$slug",
        params: { slug: cat.slug },
        className: "flex items-center justify-between group",
        "data-ocid": `home.sidebar.category.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground group-hover:text-primary transition-colors", children: cat.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3 text-muted-foreground group-hover:text-primary transition-colors" })
        ]
      }
    ) }, cat.id.toString())) })
  ] });
}
function Sidebar({
  categories,
  writers
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-6", "aria-label": "Sidebar", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdSlot, { position: AdSlotPosition.Sidebar, className: "w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarTrendingCategories, { categories }),
    writers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarPopularWriters, { writers }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-5 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-6 w-6 text-primary mx-auto mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-1", children: "Share Your Story" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "Join thousands of writers on Narrist" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          asChild: true,
          size: "sm",
          className: "w-full",
          "data-ocid": "home.sidebar.write.button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/write", children: "Start Writing" })
        }
      )
    ] })
  ] });
}
function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "outline",
        size: "sm",
        disabled: page === 1,
        onClick: () => onPage(page - 1),
        "data-ocid": "home.latest.pagination_prev",
        children: "Previous"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
      const p = i + 1;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: p === page ? "default" : "outline",
          size: "sm",
          onClick: () => onPage(p),
          "data-ocid": `home.latest.page.${p}`,
          children: p
        },
        p
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "outline",
        size: "sm",
        disabled: page === totalPages,
        onClick: () => onPage(page + 1),
        "data-ocid": "home.latest.pagination_next",
        children: "Next"
      }
    )
  ] });
}
function FeaturedHero({ articles }) {
  const [main, ...rest] = articles;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: -24 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.45 },
        className: "md:row-span-2",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleCard, { article: main, variant: "featured", index: 0 })
      }
    ),
    rest.slice(0, 2).map((article, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.45, delay: (i + 1) * 0.12 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleCard, { article, variant: "default", index: i + 1 })
      },
      article.id.toString()
    ))
  ] });
}
const PAGE_SIZE = 9;
function Home() {
  const [page, setPage] = React.useState(1);
  const offset = BigInt((page - 1) * PAGE_SIZE);
  const { data: featured, isLoading: featuredLoading } = useFeaturedArticles(3n);
  const { data: latest, isLoading: latestLoading } = useLatestArticles(
    BigInt(PAGE_SIZE + 1),
    offset
  );
  const { data: categories } = useCategories();
  const { data: writers } = useWriters(10n, 0n);
  const displayCategories = (categories == null ? void 0 : categories.length) ? categories : FALLBACK_CATEGORIES;
  const displayWriters = writers ?? [];
  const hasNextPage = ((latest == null ? void 0 : latest.length) ?? 0) > PAGE_SIZE;
  const visibleLatest = (latest == null ? void 0 : latest.slice(0, PAGE_SIZE)) ?? [];
  const totalEstimatedPages = hasNextPage ? page + 1 : page;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: "Narrist — Stories Worth Reading",
        description: "Discover insightful articles across tech, lifestyle, finance, health, and more. Premium storytelling for curious minds.",
        ogType: "website",
        keywords: [
          "blog",
          "articles",
          "tech",
          "lifestyle",
          "finance",
          "health",
          "culture",
          "stories"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AdSlot,
      {
        position: AdSlotPosition.Header,
        className: "mb-6 flex justify-center"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AdSlot,
      {
        position: AdSlotPosition.InlineTop,
        className: "mb-6 flex justify-center"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryNav, { categories: displayCategories }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mb-12", "data-ocid": "home.hero.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-5 w-5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "eyebrow", children: "Featured Stories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "ml-auto text-xs text-primary border-primary/30",
            children: "Editor's Pick"
          }
        )
      ] }),
      featuredLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedSkeleton, {}) : (featured == null ? void 0 : featured.length) ? /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedHero, { articles: featured }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8" }),
          title: "No featured stories yet",
          description: "Our editors are curating the best content — check back soon.",
          action: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "home.hero.write.button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/write", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "h-4 w-4 mr-2" }),
            "Start Writing"
          ] }) })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "home.latest.section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "headline-display text-xl font-bold", children: "Latest Stories" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
            "Page ",
            page
          ] })
        ] }),
        latestLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LatestSkeleton, {}) : visibleLatest.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6", children: visibleLatest.map((article, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.07, duration: 0.35 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ArticleCard,
                {
                  article,
                  variant: "default",
                  index: i
                }
              )
            },
            article.id.toString()
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Pagination,
            {
              page,
              totalPages: totalEstimatedPages,
              onPage: setPage
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8" }),
            title: "No stories published yet",
            description: "Be the first to share your perspective with the world.",
            action: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "home.latest.write.button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/write", children: "Write the first story" }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          AdSlot,
          {
            position: AdSlotPosition.InlineBottom,
            className: "mt-10 flex justify-center"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Sidebar, { categories: displayCategories, writers: displayWriters })
    ] })
  ] });
}
export {
  Home as default
};
