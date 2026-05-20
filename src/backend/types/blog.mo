import Common "common";

module {
  public type SeoMeta = {
    title : Text;
    description : Text;
    keywords : [Text];
    canonicalUrl : ?Text;
  };

  public type Article = {
    id : Common.ArticleId;
    authorId : Common.UserId;
    title : Text;
    slug : Text;
    body : Text;
    excerpt : Text;
    featuredImage : ?Text;
    category : Text;
    tags : [Text];
    status : Common.ArticleStatus;
    seoMeta : SeoMeta;
    ogImage : ?Text;
    publishedAt : ?Common.Timestamp;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
    viewCount : Nat;
    readTimeMinutes : Nat;
  };

  public type Category = {
    id : Common.CategoryId;
    name : Text;
    slug : Text;
    description : ?Text;
  };

  public type SocialLink = {
    platform : Text;
    url : Text;
  };

  public type Writer = {
    id : Common.UserId;
    username : Text;
    displayName : Text;
    bio : ?Text;
    profilePhoto : ?Text;
    socialLinks : [SocialLink];
    categories : [Text];
    verified : Bool;
    createdAt : Common.Timestamp;
    totalEarnings : Float;
    articleCount : Nat;
  };

  public type ThemePreference = {
    #Light;
    #Dark;
    #System;
  };

  public type Reader = {
    id : Common.UserId;
    bio : ?Text;
    readHistory : [Common.ArticleId];
    savedArticles : [Common.ArticleId];
    followedWriters : [Common.UserId];
    themePreference : ThemePreference;
    createdAt : Common.Timestamp;
  };

  public type AdSlot = {
    id : Common.AdSlotId;
    name : Text;
    position : Common.AdSlotPosition;
    adCode : Text;
    enabled : Bool;
    updatedAt : Common.Timestamp;
  };

  public type RevenueEntry = {
    id : Common.RevenueEntryId;
    articleId : Common.ArticleId;
    writerId : Common.UserId;
    adRevenue : Float;
    writerShare : Float;
    platformShare : Float;
    period : Text;
    recordedAt : Common.Timestamp;
  };

  public type Comment = {
    id : Common.CommentId;
    articleId : Common.ArticleId;
    authorId : ?Common.UserId;
    authorName : Text;
    body : Text;
    parentId : ?Common.CommentId;
    approved : Bool;
    createdAt : Common.Timestamp;
  };

  public type UserRole = {
    principal : Common.UserId;
    role : Common.Role;
    createdAt : Common.Timestamp;
  };

  public type PlatformSettings = {
    revenueSplitWriterPercent : Float;
    platformName : Text;
    sitemapEnabled : Bool;
  };

  public type AdsRevenueState = {
    var nextAdSlotId : Nat;
    var nextRevenueEntryId : Nat;
    var platformSettings : PlatformSettings;
  };

  public type ArticleCounterState = {
    var nextArticleId : Nat;
  };

  public type CategoryCounterState = {
    var nextCategoryId : Nat;
  };

  public type ArticleUpdates = {
    title : ?Text;
    slug : ?Text;
    body : ?Text;
    excerpt : ?Text;
    category : ?Text;
    tags : ?[Text];
    seoMeta : ?SeoMeta;
    status : ?Common.ArticleStatus;
  };

  public type WriterUpdates = {
    bio : ?Text;
    profilePhoto : ?Text;
    socialLinks : ?[SocialLink];
    categories : ?[Text];
  };
};
