import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, C as CategoryBadge } from "./index-BrD19OE-.js";
import { E as Eye } from "./eye-BLC3WKSN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
function ArticleCard({
  article,
  variant = "default",
  index = 0
}) {
  if (variant === "featured") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "article",
      {
        className: "group relative overflow-hidden rounded-xl card-elevated",
        "data-ocid": `article.item.${index + 1}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/article/$slug",
            params: { slug: article.slug },
            className: "block",
            children: [
              article.featuredImage ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/9] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: article.featuredImage,
                  alt: article.title,
                  className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                }
              ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/9] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-display font-bold text-primary/30", children: "N" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CategoryBadge,
                  {
                    category: article.category,
                    slug: article.category.toLowerCase()
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "headline-display text-xl md:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-3", children: article.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-metadata line-clamp-2 mb-4 prose-article", children: article.excerpt }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-metadata", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }),
                    Number(article.readTimeMinutes),
                    " min read"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3.5 w-3.5" }),
                    Number(article.viewCount).toLocaleString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto", children: formatDate(article.publishedAt ?? article.createdAt) })
                ] })
              ] })
            ]
          }
        )
      }
    );
  }
  if (variant === "compact") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "article",
      {
        className: "group flex gap-3 py-3 border-b border-border last:border-0",
        "data-ocid": `article.item.${index + 1}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/article/$slug",
            params: { slug: article.slug },
            className: "flex gap-3 w-full",
            children: [
              article.featuredImage && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: article.featuredImage,
                  alt: article.title,
                  className: "w-16 h-16 object-cover rounded-md flex-shrink-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CategoryBadge,
                  {
                    category: article.category,
                    slug: article.category.toLowerCase(),
                    clickable: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "headline-display text-sm font-semibold mt-1 line-clamp-2 group-hover:text-primary transition-colors", children: article.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-metadata text-xs mt-0.5", children: formatDate(article.publishedAt ?? article.createdAt) })
              ] })
            ]
          }
        )
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "article",
    {
      className: "group card-elevated overflow-hidden",
      "data-ocid": `article.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/article/$slug",
          params: { slug: article.slug },
          className: "block",
          children: [
            article.featuredImage ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/9] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: article.featuredImage,
                alt: article.title,
                className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              }
            ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/9] bg-gradient-to-br from-muted to-muted/50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                CategoryBadge,
                {
                  category: article.category,
                  slug: article.category.toLowerCase()
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "headline-display text-base md:text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors", children: article.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-metadata text-sm line-clamp-2 mb-3", children: article.excerpt }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-metadata text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
                  Number(article.readTimeMinutes),
                  " min"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(article.publishedAt ?? article.createdAt) })
              ] })
            ] })
          ]
        }
      )
    }
  );
}
export {
  ArticleCard as A,
  Clock as C
};
