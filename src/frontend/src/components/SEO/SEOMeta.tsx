import { useEffect } from "react";

interface SEOMetaProps {
  title: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "article";
  canonicalUrl?: string;
  author?: string;
  publishedAt?: string;
  modifiedAt?: string;
}

export default function SEOMeta({
  title,
  description = "Narrist — Premium stories, insights, and perspectives from writers around the world.",
  keywords = [],
  ogImage,
  ogType = "website",
  canonicalUrl,
  author,
  publishedAt,
  modifiedAt,
}: SEOMetaProps) {
  useEffect(() => {
    // Title — avoid double-branding when title already includes "Narrist"
    document.title = !title
      ? "Narrist — Stories Worth Reading"
      : title.includes("Narrist")
        ? title
        : `${title} | Narrist`;

    // Description
    setMeta("description", description);
    setMeta("keywords", keywords.join(", "));

    // OG tags
    setOgMeta("og:title", title);
    setOgMeta("og:description", description);
    setOgMeta("og:type", ogType);
    if (ogImage) setOgMeta("og:image", ogImage);
    if (canonicalUrl) {
      setOgMeta("og:url", canonicalUrl);
      setCanonical(canonicalUrl);
    }

    // Twitter card
    setMeta("twitter:card", ogImage ? "summary_large_image" : "summary");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    if (ogImage) setMeta("twitter:image", ogImage);

    // Article-specific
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
    modifiedAt,
  ]);

  return null;
}

function setMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setOgMeta(property: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(
    `meta[property="${property}"]`,
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(url: string) {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", url);
}
