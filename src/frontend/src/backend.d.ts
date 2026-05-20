import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Reader {
    id: UserId;
    bio?: string;
    savedArticles: Array<ArticleId>;
    followedWriters: Array<UserId>;
    createdAt: Timestamp;
    themePreference: ThemePreference;
    readHistory: Array<ArticleId>;
}
export interface WriterUpdates {
    bio?: string;
    categories?: Array<string>;
    socialLinks?: Array<SocialLink>;
    profilePhoto?: string;
}
export type Timestamp = bigint;
export type CommentId = bigint;
export interface Comment {
    id: CommentId;
    authorId?: UserId;
    body: string;
    createdAt: Timestamp;
    authorName: string;
    articleId: ArticleId;
    approved: boolean;
    parentId?: CommentId;
}
export interface SocialLink {
    url: string;
    platform: string;
}
export type AdSlotId = bigint;
export interface RevenueEntry {
    id: RevenueEntryId;
    writerShare: number;
    writerId: UserId;
    adRevenue: number;
    platformShare: number;
    period: string;
    recordedAt: Timestamp;
    articleId: ArticleId;
}
export type ArticleId = bigint;
export interface PlatformSettings {
    revenueSplitWriterPercent: number;
    sitemapEnabled: boolean;
    platformName: string;
}
export interface Writer {
    id: UserId;
    bio?: string;
    categories: Array<string>;
    verified: boolean;
    username: string;
    displayName: string;
    socialLinks: Array<SocialLink>;
    createdAt: Timestamp;
    profilePhoto?: string;
    totalEarnings: number;
    articleCount: bigint;
}
export type UserId = Principal;
export interface AdSlot {
    id: AdSlotId;
    name: string;
    enabled: boolean;
    updatedAt: Timestamp;
    adCode: string;
    position: AdSlotPosition;
}
export interface SeoMeta {
    title: string;
    description: string;
    keywords: Array<string>;
    canonicalUrl?: string;
}
export type CategoryId = bigint;
export interface ArticleUpdates {
    status?: ArticleStatus;
    title?: string;
    seoMeta?: SeoMeta;
    body?: string;
    slug?: string;
    tags?: Array<string>;
    excerpt?: string;
    category?: string;
}
export type RevenueEntryId = bigint;
export interface Category {
    id: CategoryId;
    name: string;
    slug: string;
    description?: string;
}
export interface Article {
    id: ArticleId;
    status: ArticleStatus;
    title: string;
    seoMeta: SeoMeta;
    authorId: UserId;
    body: string;
    featuredImage?: string;
    createdAt: Timestamp;
    slug: string;
    tags: Array<string>;
    publishedAt?: Timestamp;
    updatedAt: Timestamp;
    ogImage?: string;
    viewCount: bigint;
    excerpt: string;
    category: string;
    readTimeMinutes: bigint;
}
export enum AdSlotPosition {
    Footer = "Footer",
    Header = "Header",
    Sidebar = "Sidebar",
    InlineBottom = "InlineBottom",
    InlineTop = "InlineTop"
}
export enum ArticleStatus {
    Draft = "Draft",
    Scheduled = "Scheduled",
    Archived = "Archived",
    Published = "Published"
}
export enum Role {
    Reader = "Reader",
    Admin = "Admin",
    Writer = "Writer"
}
export enum ThemePreference {
    Light = "Light",
    System = "System",
    Dark = "Dark"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addComment(articleId: ArticleId, authorId: UserId | null, authorName: string, body: string, parentId: CommentId | null): Promise<CommentId>;
    addToReadHistory(principal: Principal, articleId: ArticleId): Promise<void>;
    approveComment(id: CommentId): Promise<boolean>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignRole(principal: Principal, role: Role): Promise<boolean>;
    bootstrapAdmin(principal: Principal): Promise<boolean>;
    createAdSlot(name: string, position: AdSlotPosition, adCode: string, enabled: boolean): Promise<AdSlotId>;
    createArticle(authorId: UserId, title: string, slug: string, body: string, excerpt: string, category: string, tags: Array<string>, seoMeta: SeoMeta, ogImage: string | null, featuredImage: string | null): Promise<ArticleId>;
    createCategory(name: string, slug: string, description: string | null): Promise<CategoryId>;
    createReader(principal: Principal): Promise<boolean>;
    deleteAdSlot(id: AdSlotId): Promise<boolean>;
    deleteArticle(id: ArticleId): Promise<boolean>;
    deleteComment(id: CommentId): Promise<boolean>;
    followWriter(principal: Principal, writerId: UserId): Promise<boolean>;
    getAdSlot(id: AdSlotId): Promise<AdSlot | null>;
    getArticle(id: ArticleId): Promise<Article | null>;
    getArticleBySlug(slug: string): Promise<Article | null>;
    getArticleRevenue(articleId: ArticleId): Promise<Array<RevenueEntry>>;
    getCallerUserRole(): Promise<UserRole>;
    getCategory(id: CategoryId): Promise<Category | null>;
    getPlatformRevenue(period: string | null): Promise<number>;
    getReader(principal: Principal): Promise<Reader | null>;
    getRole(principal: Principal): Promise<Role | null>;
    getSettings(): Promise<PlatformSettings>;
    getTotalWriterEarnings(writerId: UserId): Promise<number>;
    getWriter(principal: UserId): Promise<Writer | null>;
    getWriterByUsername(username: string): Promise<Writer | null>;
    getWriterRevenue(writerId: UserId): Promise<Array<RevenueEntry>>;
    incrementViewCount(id: ArticleId): Promise<void>;
    isAdmin(principal: Principal): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    isWriter(principal: Principal): Promise<boolean>;
    listAdSlots(): Promise<Array<AdSlot>>;
    listApprovedComments(articleId: ArticleId): Promise<Array<Comment>>;
    listArticlesByCategory(category: string, limit: bigint, offset: bigint): Promise<Array<Article>>;
    listCategories(): Promise<Array<Category>>;
    listEnabledAdSlots(): Promise<Array<AdSlot>>;
    listFeaturedArticles(limit: bigint): Promise<Array<Article>>;
    listFollowedWriters(principal: Principal): Promise<Array<Writer>>;
    listLatestArticles(limit: bigint, offset: bigint): Promise<Array<Article>>;
    listPendingComments(writerId: UserId): Promise<Array<Comment>>;
    listWriterArticles(writerId: UserId, limit: bigint, offset: bigint): Promise<Array<Article>>;
    listWriters(limit: bigint, offset: bigint): Promise<Array<Writer>>;
    publishArticle(id: ArticleId): Promise<boolean>;
    recordRevenue(articleId: ArticleId, writerId: UserId, adRevenue: number, period: string): Promise<RevenueEntryId>;
    registerWriter(principal: UserId, username: string, displayName: string, bio: string | null, profilePhoto: string | null, socialLinks: Array<SocialLink>, categories: Array<string>): Promise<boolean>;
    rejectComment(id: CommentId): Promise<boolean>;
    removeSavedArticle(principal: Principal, articleId: ArticleId): Promise<boolean>;
    saveArticle(principal: Principal, articleId: ArticleId): Promise<boolean>;
    searchArticles(searchTerm: string, limit: bigint): Promise<Array<Article>>;
    unfollowWriter(principal: Principal, writerId: UserId): Promise<boolean>;
    updateAdSlot(id: AdSlotId, name: string | null, adCode: string | null, enabled: boolean | null): Promise<boolean>;
    updateArticle(id: ArticleId, updates: ArticleUpdates): Promise<boolean>;
    updateReader(principal: Principal, bio: string | null, themePreference: ThemePreference | null): Promise<boolean>;
    updateSettings(revenueSplitWriterPercent: number | null, platformName: string | null, sitemapEnabled: boolean | null): Promise<boolean>;
    updateWriter(principal: UserId, updates: WriterUpdates): Promise<boolean>;
}
