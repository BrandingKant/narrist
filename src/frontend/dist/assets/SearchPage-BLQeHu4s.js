import { c as createLucideIcon, p as useSearch, q as useNavigate, r as reactExports, s as useSearchArticles, j as jsxRuntimeExports, t as Search, n as LoadingSpinner } from "./index-BrD19OE-.js";
import { I as Input } from "./input-HetrdIbo.js";
import { A as ArticleCard } from "./ArticleCard-CBrtYjrs.js";
import { S as SEOMeta, E as EmptyState } from "./EmptyState-DS_bUShc.js";
import { S as Sparkles } from "./sparkles-BmX2DVS3.js";
import "./eye-BLC3WKSN.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m13.5 8.5-5 5", key: "1cs55j" }],
  ["path", { d: "m8.5 8.5 5 5", key: "a8mexj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
];
const SearchX = createLucideIcon("search-x", __iconNode);
function SearchStructuredData() {
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const data = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Narrist",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${window.location.origin}/search?q={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    };
    if (ref.current) {
      ref.current.textContent = JSON.stringify(data);
    }
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("script", { ref, type: "application/ld+json" });
}
const TRENDING_TOPICS = [
  "Technology",
  "Lifestyle",
  "Finance",
  "Health",
  "Travel",
  "Culture",
  "Education",
  "Business"
];
function SearchPage() {
  const searchParams = useSearch({ strict: false });
  const navigate = useNavigate();
  const [query, setQuery] = reactExports.useState(searchParams.q ?? "");
  const [debouncedQuery, setDebouncedQuery] = reactExports.useState(query);
  const inputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    setQuery(searchParams.q ?? "");
    setDebouncedQuery(searchParams.q ?? "");
  }, [searchParams.q]);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);
  const { data: results, isLoading } = useSearchArticles(debouncedQuery);
  function handleQueryChange(e) {
    const val = e.target.value;
    setQuery(val);
    navigate({ to: "/search", search: { q: val } });
  }
  function setTopicQuery(topic) {
    var _a;
    setQuery(topic);
    navigate({ to: "/search", search: { q: topic } });
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  }
  const hasQuery = debouncedQuery.length > 2;
  const hasResults = ((results == null ? void 0 : results.length) ?? 0) > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SEOMeta,
      {
        title: debouncedQuery ? `Search: "${debouncedQuery}"` : "Search Stories",
        description: "Search thousands of stories, articles, and perspectives on Narrist."
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SearchStructuredData, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "search.page", className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "headline-lg mb-3", children: "Find Your Story" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md mx-auto", children: "Discover articles, writers, and perspectives across every topic that matters to you." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              ref: inputRef,
              type: "search",
              value: query,
              onChange: handleQueryChange,
              placeholder: "Search articles, topics, writers…",
              className: "pl-12 h-14 text-base rounded-xl shadow-sm",
              autoFocus: true,
              "data-ocid": "search.input"
            }
          )
        ] }),
        hasQuery && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-sm text-muted-foreground mt-3 text-center",
            "data-ocid": "search.result_count",
            children: isLoading ? "Searching…" : `${(results == null ? void 0 : results.length) ?? 0} result${(results == null ? void 0 : results.length) !== 1 ? "s" : ""} for "${debouncedQuery}"`
          }
        )
      ] }),
      !hasQuery && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "max-w-2xl mx-auto mb-10",
          "data-ocid": "search.trending_topics",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-muted-foreground", children: "Popular topics" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: TRENDING_TOPICS.map((topic) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setTopicQuery(topic),
                className: "px-4 py-1.5 rounded-full text-sm font-medium border border-border bg-card hover:bg-muted hover:border-primary/40 transition-smooth",
                "data-ocid": `search.topic.${topic.toLowerCase()}`,
                children: topic
              },
              topic
            )) })
          ]
        }
      ),
      isLoading && hasQuery ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { text: "Searching stories…" }) : hasQuery && !hasResults ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SearchX, { className: "h-8 w-8" }),
          title: "No results found",
          description: `We couldn't find anything matching "${debouncedQuery}". Try different keywords or browse by category.`,
          "data-ocid": "search.empty_state"
        }
      ) : hasResults ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6",
          "data-ocid": "search.results.list",
          children: (results ?? []).map((article, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ArticleCard,
            {
              article,
              variant: "default",
              index: i
            },
            article.id.toString()
          ))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center text-muted-foreground py-16",
          "data-ocid": "search.prompt_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-14 w-14 mx-auto mb-4 opacity-10" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "Start typing to search for stories" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1 opacity-70", children: "Search by title, category, topic, or author name" })
          ]
        }
      )
    ] })
  ] });
}
export {
  SearchPage as default
};
