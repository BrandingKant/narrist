// Re-export all types from the generated backend bindings
export type {
  Article,
  ArticleId,
  ArticleUpdates,
  AdSlot,
  AdSlotId,
  Category,
  CategoryId,
  Comment,
  CommentId,
  PlatformSettings,
  Reader,
  RevenueEntry,
  RevenueEntryId,
  SeoMeta,
  SocialLink,
  Timestamp,
  UserId,
  Writer,
  WriterUpdates,
} from "./backend";

export {
  AdSlotPosition,
  ArticleStatus,
  Role,
  ThemePreference,
  UserRole,
} from "./backend";

// UI-specific types
export interface NavItem {
  label: string;
  href: string;
}

export interface SearchResult {
  articles: import("./backend").Article[];
  query: string;
}

export type AppUserRole = "admin" | "writer" | "reader" | "guest";
