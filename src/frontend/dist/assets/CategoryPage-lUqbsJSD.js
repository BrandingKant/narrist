import { c as createLucideIcon, g as useParams, R as React, b as useCategories, k as useArticlesByCategory, j as jsxRuntimeExports, B as BookOpen, A as AdSlot, e as AdSlotPosition, L as Link, S as Skeleton, f as Button } from "./index-BrD19OE-.js";
import { B as Badge } from "./badge-BbQMxBAa.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BU_BhTEq.js";
import { A as ArticleCard } from "./ArticleCard-CBrtYjrs.js";
import { S as SEOMeta, E as EmptyState } from "./EmptyState-DS_bUShc.js";
import { m as motion } from "./proxy-CjYntwvV.js";
import { H as House } from "./house-CwY3jJQi.js";
import "./index-DUe3nMM1.js";
import "./eye-BLC3WKSN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
function ArticleGridSkeleton() {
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
function filterByDate(articles, range) {
  if (range === "all") return articles;
  const now = Date.now();
  const cutoff = range === "month" ? now - 30 * 24 * 60 * 60 * 1e3 : now - 365 * 24 * 60 * 60 * 1e3;
  return articles.filter((a) => {
    const ts = Number(a.publishedAt ?? a.createdAt) / 1e6;
    return ts >= cutoff;
  });
}
function sortArticles(articles, sort) {
  const sorted = [...articles];
  if (sort === "newest") {
    sorted.sort(
      (a, b) => Number(b.publishedAt ?? b.createdAt) - Number(a.publishedAt ?? a.createdAt)
    );
  } else if (sort === "oldest") {
    sorted.sort(
      (a, b) => Number(a.publishedAt ?? a.createdAt) - Number(b.publishedAt ?? b.createdAt)
    );
  } else if (sort === "trending") {
    sorted.sort((a, b) => Number(b.viewCount) - Number(a.viewCount));
  }
  return sorted;
}
function Pagination({ page, hasNext, onPage }) {
  if (page === 1 && !hasNext) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 mt-10 pt-8 border-t border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "outline",
        size: "sm",
        disabled: page === 1,
        onClick: () => onPage(page - 1),
        "data-ocid": "category.pagination_prev",
        children: "← Previous"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
      "Page ",
      page
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "outline",
        size: "sm",
        disabled: !hasNext,
        onClick: () => onPage(page + 1),
        "data-ocid": "category.pagination_next",
        children: "Next →"
      }
    )
  ] });
}
function Breadcrumb({ categoryName }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "nav",
    {
      "aria-label": "Breadcrumb",
      className: "flex items-center gap-1.5 text-sm text-muted-foreground mb-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/",
            className: "flex items-center gap-1 hover:text-primary transition-colors",
            "data-ocid": "category.breadcrumb.home.link",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Home" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5 flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: categoryName })
      ]
    }
  );
}
function CategoryHero({
  name,
  description,
  articleCount
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.header,
    {
      initial: { opacity: 0, y: -12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4 },
      className: "mb-8 pb-8 border-b border-border",
      "data-ocid": "category.hero.section",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow mb-2", children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "headline-lg mb-3", children: name }),
          description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl leading-relaxed", children: description })
        ] }),
        articleCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: "flex-shrink-0 text-sm px-3 py-1 border-primary/30 text-primary",
            children: [
              articleCount,
              " ",
              articleCount === 1 ? "story" : "stories"
            ]
          }
        )
      ] })
    }
  );
}
function FilterBar({ sort, dateRange, onSort, onDateRange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-wrap items-center gap-3 mb-8 p-4 bg-muted/30 rounded-xl border border-border",
      "data-ocid": "category.filter.section",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground mr-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Filter & Sort" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-3.5 w-3.5 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: sort, onValueChange: (v) => onSort(v), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                className: "w-36 h-8 text-sm",
                "data-ocid": "category.sort.select",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sort by" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "newest", children: "Newest First" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "oldest", children: "Oldest First" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "trending", children: "Trending" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: dateRange,
            onValueChange: (v) => onDateRange(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  className: "w-36 h-8 text-sm",
                  "data-ocid": "category.date_range.select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Time range" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Time" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "month", children: "This Month" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "year", children: "This Year" })
              ] })
            ]
          }
        )
      ]
    }
  );
}
const PAGE_SIZE = 12;
function CategoryPage() {
  const { slug } = useParams({ from: "/category/$slug" });
  const [sort, setSort] = React.useState("newest");
  const [dateRange, setDateRange] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const offset = BigInt((page - 1) * PAGE_SIZE);
  const { data: categories } = useCategories();
  const { data: rawArticles, isLoading } = useArticlesByCategory(
    slug,
    BigInt(PAGE_SIZE + 1),
    offset
  );
  const category = categories == null ? void 0 : categories.find((c) => c.slug === slug);
  const categoryName = (category == null ? void 0 : category.name) ?? slug.charAt(0).toUpperCase() + slug.slice(1);
  const categoryDescription = (category == null ? void 0 : category.description) ?? void 0;
  const filtered = React.useMemo(() => {
    const base = (rawArticles == null ? void 0 : rawArticles.slice(0, PAGE_SIZE)) ?? [];
    return sortArticles(filterByDate(base, dateRange), sort);
  }, [rawArticles, sort, dateRange]);
  const hasNextPage = ((rawArticles == null ? void 0 : rawArticles.length) ?? 0) > PAGE_SIZE;
  const articleCount = filtered.length;
  const prevFilters = React.useRef({ sort, dateRange, slug });
  if (prevFilters.current.sort !== sort || prevFilters.current.dateRange !== dateRange || prevFilters.current.slug !== slug) {
    prevFilters.current = { sort, dateRange, slug };
    if (page !== 1) setPage(1);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: `${categoryName} — Narrist`,
        description: categoryDescription ?? `Read the best ${categoryName} stories on Narrist. Insightful articles, perspectives, and analysis.`,
        ogType: "website",
        keywords: [
          categoryName.toLowerCase(),
          "articles",
          "stories",
          "narrist"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { categoryName }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CategoryHero,
      {
        name: categoryName,
        description: categoryDescription,
        articleCount
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "category.articles.section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          FilterBar,
          {
            sort,
            dateRange,
            onSort: setSort,
            onDateRange: setDateRange
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleGridSkeleton, {}) : filtered.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6", children: filtered.map((article, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.06, duration: 0.35 },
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
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pagination, { page, hasNext: hasNextPage, onPage: setPage })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-8 w-8" }),
            title: `No ${categoryName} stories yet`,
            description: "Be the first to write about this topic and inspire others.",
            "data-ocid": "category.articles.empty_state"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-6", "aria-label": "Category sidebar", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(AdSlot, { position: AdSlotPosition.Sidebar, className: "w-full" }),
        categories && categories.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4", children: "More Categories" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: categories.filter((c) => c.slug !== slug).slice(0, 8).map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/category/$slug",
              params: { slug: cat.slug },
              className: "flex items-center justify-between group text-sm",
              "data-ocid": `category.sidebar.cat.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground group-hover:text-primary transition-colors", children: cat.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" })
              ]
            }
          ) }, cat.id.toString())) })
        ] })
      ] })
    ] })
  ] });
}
export {
  CategoryPage as default
};
