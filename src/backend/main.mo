import Common "types/common";
import Blog "types/blog";
import AdSlotsLib "lib/adslots";
import SettingsLib "lib/settings";
import CategoryLib "lib/categories";
import CommentsLib "lib/comments";
import ReadersLib "lib/readers";
import RolesLib "lib/roles";
import AdsRevenueMixin "mixins/ads-revenue-api";
import ArticlesApi "mixins/articles-api";
import CategoriesApi "mixins/categories-api";
import WritersApi "mixins/writers-api";
import CommentsMixin "mixins/comments-api";
import ReadersMixin "mixins/readers-api";
import RolesMixin "mixins/roles-api";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";

actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Ad slots state
  let adSlots = List.empty<Blog.AdSlot>();

  // Revenue state
  let revenueEntries = List.empty<Blog.RevenueEntry>();

  // Ads + revenue mutable state
  let adsRevenueState : Blog.AdsRevenueState = {
    var nextAdSlotId = 0;
    var nextRevenueEntryId = 0;
    var platformSettings = SettingsLib.defaults();
  };

  // Admin principal — set to Swami Chavan's login identity placeholder
  // (replaced at deploy time; anonymous is a safe fallback for local testing)
  let adminPrincipal : Common.UserId = Principal.anonymous();

  // Article state
  let articles = List.empty<Blog.Article>();
  let articleSlugIndex = Map.empty<Text, Common.ArticleId>();
  let articleState : Blog.ArticleCounterState = { var nextArticleId = 0 };

  // Category state
  let categories = List.empty<Blog.Category>();
  let categorySlugIndex = Map.empty<Text, Common.CategoryId>();
  let categoryState : Blog.CategoryCounterState = { var nextCategoryId = 0 };

  // Writer state
  let writers = List.empty<Blog.Writer>();
  let writerUsernameIndex = Map.empty<Text, Common.UserId>();

  // Seed default ad slot positions on first run (idempotent: runs only once)
  adsRevenueState.nextAdSlotId := AdSlotsLib.seedDefaults(adSlots, adsRevenueState.nextAdSlotId);

  // Seed 12 default categories on first run (idempotent)
  categoryState.nextCategoryId := CategoryLib.seedCategories(categories, categorySlugIndex, categoryState.nextCategoryId);

  include AdsRevenueMixin(
    adSlots,
    revenueEntries,
    adsRevenueState,
    adminPrincipal,
  );
  include ArticlesApi(articles, articleSlugIndex, articleState);
  include CategoriesApi(categories, categorySlugIndex, categoryState);
  include WritersApi(writers, writerUsernameIndex);

  // Comments, readers, roles state
  let commentsState = CommentsLib.initState();
  let readersState = ReadersLib.initState(writers);
  let rolesState = RolesLib.initState();

  include CommentsMixin(accessControlState, commentsState, articles);
  include ReadersMixin(accessControlState, readersState);
  include RolesMixin(accessControlState, rolesState);
};
