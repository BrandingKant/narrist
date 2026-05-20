import { r as reactExports, j as jsxRuntimeExports, V as cn } from "./index-BrD19OE-.js";
function SEOMeta({
  title,
  description = "Narrist — Premium stories, insights, and perspectives from writers around the world.",
  keywords = [],
  ogImage,
  ogType = "website",
  canonicalUrl,
  author,
  publishedAt,
  modifiedAt
}) {
  reactExports.useEffect(() => {
    document.title = !title ? "Narrist — Stories Worth Reading" : title.includes("Narrist") ? title : `${title} | Narrist`;
    setMeta("description", description);
    setMeta("keywords", keywords.join(", "));
    setOgMeta("og:title", title);
    setOgMeta("og:description", description);
    setOgMeta("og:type", ogType);
    if (ogImage) setOgMeta("og:image", ogImage);
    if (canonicalUrl) {
      setOgMeta("og:url", canonicalUrl);
      setCanonical(canonicalUrl);
    }
    setMeta("twitter:card", ogImage ? "summary_large_image" : "summary");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    if (ogImage) setMeta("twitter:image", ogImage);
    if (ogType === "article") {
      if (author) setOgMeta("article:author", author);
      if (publishedAt) setOgMeta("article:published_time", publishedAt);
      if (modifiedAt) setOgMeta("article:modified_time", modifiedAt);
    }
  }, [
    title,
    description,
    keywords,
    ogImage,
    ogType,
    canonicalUrl,
    author,
    publishedAt,
    modifiedAt
  ]);
  return null;
}
function setMeta(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}
function setOgMeta(property, content) {
  let el = document.querySelector(
    `meta[property="${property}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}
function setCanonical(url) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", url);
}
function EmptyState({
  icon,
  title,
  description,
  action,
  className
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex flex-col items-center justify-center gap-4 py-16 px-6 text-center",
        className
      ),
      "data-ocid": "empty_state",
      children: [
        icon && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "headline-display text-lg font-semibold text-foreground", children: title }),
          description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-metadata leading-relaxed", children: description })
        ] }),
        action && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2", children: action })
      ]
    }
  );
}
export {
  EmptyState as E,
  SEOMeta as S
};
