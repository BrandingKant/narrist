import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { AdSlotPosition, Role } from "../backend";
import type {
  AdSlot,
  AdSlotId,
  Article,
  ArticleId,
  ArticleUpdates,
  Category,
  CategoryId,
  Comment,
  CommentId,
  PlatformSettings,
  Reader,
  RevenueEntry,
  SeoMeta,
  SocialLink,
  UserId,
  Writer,
  WriterUpdates,
} from "../types";

function useActorReady() {
  const { actor, isFetching } = useActor(createActor);
  return { actor, enabled: !!actor && !isFetching };
}

// ── Articles ────────────────────────────────────────────────────────────────

export function useLatestArticles(limit = 10n, offset = 0n) {
  const { actor, enabled } = useActorReady();
  return useQuery<Article[]>({
    queryKey: ["articles", "latest", limit.toString(), offset.toString()],
    queryFn: () => actor!.listLatestArticles(limit, offset),
    enabled,
  });
}

export function useFeaturedArticles(limit = 6n) {
  const { actor, enabled } = useActorReady();
  return useQuery<Article[]>({
    queryKey: ["articles", "featured", limit.toString()],
    queryFn: () => actor!.listFeaturedArticles(limit),
    enabled,
  });
}

export function useArticleBySlug(slug: string) {
  const { actor, enabled } = useActorReady();
  return useQuery<Article | null>({
    queryKey: ["article", "slug", slug],
    queryFn: () => actor!.getArticleBySlug(slug),
    enabled: enabled && !!slug,
  });
}

export function useArticle(id: ArticleId | null) {
  const { actor, enabled } = useActorReady();
  return useQuery<Article | null>({
    queryKey: ["article", id?.toString()],
    queryFn: () => actor!.getArticle(id!),
    enabled: enabled && id !== null,
  });
}

export function useArticlesByCategory(
  category: string,
  limit = 12n,
  offset = 0n,
) {
  const { actor, enabled } = useActorReady();
  return useQuery<Article[]>({
    queryKey: [
      "articles",
      "category",
      category,
      limit.toString(),
      offset.toString(),
    ],
    queryFn: () => actor!.listArticlesByCategory(category, limit, offset),
    enabled: enabled && !!category,
  });
}

export function useWriterArticles(
  writerId: UserId | null,
  limit = 12n,
  offset = 0n,
) {
  const { actor, enabled } = useActorReady();
  return useQuery<Article[]>({
    queryKey: [
      "articles",
      "writer",
      writerId?.toString(),
      limit.toString(),
      offset.toString(),
    ],
    queryFn: () => actor!.listWriterArticles(writerId!, limit, offset),
    enabled: enabled && !!writerId,
  });
}

export function useSearchArticles(searchTerm: string, limit = 20n) {
  const { actor, enabled } = useActorReady();
  return useQuery<Article[]>({
    queryKey: ["articles", "search", searchTerm],
    queryFn: () => actor!.searchArticles(searchTerm, limit),
    enabled: enabled && searchTerm.length > 2,
  });
}

export function useCreateArticle() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      authorId: UserId;
      title: string;
      slug: string;
      body: string;
      excerpt: string;
      category: string;
      tags: string[];
      seoMeta: SeoMeta;
      ogImage: string | null;
      featuredImage: string | null;
    }) =>
      actor!.createArticle(
        args.authorId,
        args.title,
        args.slug,
        args.body,
        args.excerpt,
        args.category,
        args.tags,
        args.seoMeta,
        args.ogImage,
        args.featuredImage,
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["articles"] }),
  });
}

export function useUpdateArticle() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, updates }: { id: ArticleId; updates: ArticleUpdates }) =>
      actor!.updateArticle(id, updates),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["articles"] }),
  });
}

export function usePublishArticle() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: ArticleId) => actor!.publishArticle(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["articles"] }),
  });
}

export function useDeleteArticle() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: ArticleId) => actor!.deleteArticle(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["articles"] }),
  });
}

export function useIncrementViewCount() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: (id: ArticleId) => actor!.incrementViewCount(id),
  });
}

// ── Categories ────────────────────────────────────────────────────────────────

export function useCategories() {
  const { actor, enabled } = useActorReady();
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: () => actor!.listCategories(),
    enabled,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCategory(id: CategoryId | null) {
  const { actor, enabled } = useActorReady();
  return useQuery<Category | null>({
    queryKey: ["category", id?.toString()],
    queryFn: () => actor!.getCategory(id!),
    enabled: enabled && id !== null,
  });
}

export function useCreateCategory() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      name,
      slug,
      description,
    }: { name: string; slug: string; description: string | null }) =>
      actor!.createCategory(name, slug, description),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

// ── Writers ────────────────────────────────────────────────────────────────

export function useWriter(principal: Principal | null) {
  const { actor, enabled } = useActorReady();
  return useQuery<Writer | null>({
    queryKey: ["writer", principal?.toString()],
    queryFn: () => actor!.getWriter(principal!),
    enabled: enabled && !!principal,
  });
}

export function useWriterByUsername(username: string) {
  const { actor, enabled } = useActorReady();
  return useQuery<Writer | null>({
    queryKey: ["writer", "username", username],
    queryFn: () => actor!.getWriterByUsername(username),
    enabled: enabled && !!username,
  });
}

export function useWriters(limit = 20n, offset = 0n) {
  const { actor, enabled } = useActorReady();
  return useQuery<Writer[]>({
    queryKey: ["writers", limit.toString(), offset.toString()],
    queryFn: () => actor!.listWriters(limit, offset),
    enabled,
  });
}

export function useRegisterWriter() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      principal: UserId;
      username: string;
      displayName: string;
      bio: string | null;
      profilePhoto: string | null;
      socialLinks: SocialLink[];
      categories: string[];
    }) =>
      actor!.registerWriter(
        args.principal,
        args.username,
        args.displayName,
        args.bio,
        args.profilePhoto,
        args.socialLinks,
        args.categories,
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["writers"] }),
  });
}

export function useUpdateWriter() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      principal,
      updates,
    }: { principal: UserId; updates: WriterUpdates }) =>
      actor!.updateWriter(principal, updates),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["writers"] }),
  });
}

// ── Readers ────────────────────────────────────────────────────────────────

export function useReader(principal: Principal | null) {
  const { actor, enabled } = useActorReady();
  return useQuery<Reader | null>({
    queryKey: ["reader", principal?.toString()],
    queryFn: () => actor!.getReader(principal!),
    enabled: enabled && !!principal,
  });
}

export function useCreateReader() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (p: Principal) => actor!.createReader(p),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reader"] }),
  });
}

export function useSaveArticle() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      principal,
      articleId,
    }: { principal: Principal; articleId: ArticleId }) =>
      actor!.saveArticle(principal, articleId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reader"] }),
  });
}

export function useRemoveSavedArticle() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      principal,
      articleId,
    }: { principal: Principal; articleId: ArticleId }) =>
      actor!.removeSavedArticle(principal, articleId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reader"] }),
  });
}

export function useFollowWriter() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      principal,
      writerId,
    }: { principal: Principal; writerId: UserId }) =>
      actor!.followWriter(principal, writerId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reader"] }),
  });
}

export function useUnfollowWriter() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      principal,
      writerId,
    }: { principal: Principal; writerId: UserId }) =>
      actor!.unfollowWriter(principal, writerId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reader"] }),
  });
}

export function useFollowedWriters(principal: Principal | null) {
  const { actor, enabled } = useActorReady();
  return useQuery<Writer[]>({
    queryKey: ["followedWriters", principal?.toString()],
    queryFn: () => actor!.listFollowedWriters(principal!),
    enabled: enabled && !!principal,
  });
}

// ── Comments ────────────────────────────────────────────────────────────────

export function useApprovedComments(articleId: ArticleId | null) {
  const { actor, enabled } = useActorReady();
  return useQuery<Comment[]>({
    queryKey: ["comments", "approved", articleId?.toString()],
    queryFn: () => actor!.listApprovedComments(articleId!),
    enabled: enabled && articleId !== null,
  });
}

export function usePendingComments(writerId: UserId | null) {
  const { actor, enabled } = useActorReady();
  return useQuery<Comment[]>({
    queryKey: ["comments", "pending", writerId?.toString()],
    queryFn: () => actor!.listPendingComments(writerId!),
    enabled: enabled && !!writerId,
  });
}

export function useAddComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      articleId: ArticleId;
      authorId: UserId | null;
      authorName: string;
      body: string;
      parentId: CommentId | null;
    }) =>
      actor!.addComment(
        args.articleId,
        args.authorId,
        args.authorName,
        args.body,
        args.parentId,
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["comments"] }),
  });
}

export function useApproveComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: CommentId) => actor!.approveComment(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["comments"] }),
  });
}

export function useRejectComment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: CommentId) => actor!.rejectComment(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["comments"] }),
  });
}

// ── Ad Slots ────────────────────────────────────────────────────────────────

export function useEnabledAdSlots() {
  const { actor, enabled } = useActorReady();
  return useQuery<AdSlot[]>({
    queryKey: ["adSlots", "enabled"],
    queryFn: () => actor!.listEnabledAdSlots(),
    enabled,
    staleTime: 10 * 60 * 1000,
  });
}

export function useAdSlots() {
  const { actor, enabled } = useActorReady();
  return useQuery<AdSlot[]>({
    queryKey: ["adSlots", "all"],
    queryFn: () => actor!.listAdSlots(),
    enabled,
  });
}

export function useCreateAdSlot() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      name: string;
      position: AdSlotPosition;
      adCode: string;
      enabled: boolean;
    }) =>
      actor!.createAdSlot(args.name, args.position, args.adCode, args.enabled),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adSlots"] }),
  });
}

export function useUpdateAdSlot() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      id: AdSlotId;
      name: string | null;
      adCode: string | null;
      enabled: boolean | null;
    }) => actor!.updateAdSlot(args.id, args.name, args.adCode, args.enabled),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adSlots"] }),
  });
}

export function useDeleteAdSlot() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: AdSlotId) => actor!.deleteAdSlot(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["adSlots"] }),
  });
}

// ── Revenue ────────────────────────────────────────────────────────────────

export function useWriterRevenue(writerId: UserId | null) {
  const { actor, enabled } = useActorReady();
  return useQuery<RevenueEntry[]>({
    queryKey: ["revenue", "writer", writerId?.toString()],
    queryFn: () => actor!.getWriterRevenue(writerId!),
    enabled: enabled && !!writerId,
  });
}

export function useArticleRevenue(articleId: ArticleId | null) {
  const { actor, enabled } = useActorReady();
  return useQuery<RevenueEntry[]>({
    queryKey: ["revenue", "article", articleId?.toString()],
    queryFn: () => actor!.getArticleRevenue(articleId!),
    enabled: enabled && articleId !== null,
  });
}

export function useTotalWriterEarnings(writerId: UserId | null) {
  const { actor, enabled } = useActorReady();
  return useQuery<number>({
    queryKey: ["revenue", "earnings", writerId?.toString()],
    queryFn: () => actor!.getTotalWriterEarnings(writerId!),
    enabled: enabled && !!writerId,
  });
}

export function usePlatformRevenue(period: string | null = null) {
  const { actor, enabled } = useActorReady();
  return useQuery<number>({
    queryKey: ["revenue", "platform", period],
    queryFn: () => actor!.getPlatformRevenue(period),
    enabled,
  });
}

// ── Settings ────────────────────────────────────────────────────────────────

export function usePlatformSettings() {
  const { actor, enabled } = useActorReady();
  return useQuery<PlatformSettings>({
    queryKey: ["settings"],
    queryFn: () => actor!.getSettings(),
    enabled,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateSettings() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: {
      revenueSplitWriterPercent: number | null;
      platformName: string | null;
      sitemapEnabled: boolean | null;
    }) =>
      actor!.updateSettings(
        args.revenueSplitWriterPercent,
        args.platformName,
        args.sitemapEnabled,
      ),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["settings"] }),
  });
}

// ── Admin / Roles ────────────────────────────────────────────────────────────

export function useIsCallerAdmin() {
  const { actor, enabled } = useActorReady();
  return useQuery<boolean>({
    queryKey: ["isCallerAdmin"],
    queryFn: () => actor!.isCallerAdmin(),
    enabled,
  });
}

export function useAssignRole() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ principal, role }: { principal: Principal; role: Role }) =>
      actor!.assignRole(principal, role),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["isCallerAdmin"] }),
  });
}

export function useBootstrapAdmin() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (principal: Principal) => actor!.bootstrapAdmin(principal),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["isCallerAdmin"] }),
  });
}
