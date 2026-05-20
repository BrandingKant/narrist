import Types "../types/blog";
import Common "../types/common";
import ArticleLib "../lib/articles";
import List "mo:core/List";
import Map "mo:core/Map";

mixin (
  articles : List.List<Types.Article>,
  slugIndex : Map.Map<Text, Common.ArticleId>,
  articleState : Types.ArticleCounterState,
) {
  public shared func createArticle(
    authorId : Common.UserId,
    title : Text,
    slug : Text,
    body : Text,
    excerpt : Text,
    category : Text,
    tags : [Text],
    seoMeta : Types.SeoMeta,
    ogImage : ?Text,
    featuredImage : ?Text,
  ) : async Common.ArticleId {
    let id = ArticleLib.createArticle(
      articles,
      slugIndex,
      articleState.nextArticleId,
      { authorId; title; slug; body; excerpt; category; tags; seoMeta; ogImage; featuredImage },
    );
    articleState.nextArticleId += 1;
    id;
  };

  public shared func updateArticle(
    id : Common.ArticleId,
    updates : Types.ArticleUpdates,
  ) : async Bool {
    ArticleLib.updateArticle(articles, slugIndex, id, updates);
  };

  public shared func publishArticle(id : Common.ArticleId) : async Bool {
    ArticleLib.publishArticle(articles, id);
  };

  public query func getArticle(id : Common.ArticleId) : async ?Types.Article {
    ArticleLib.getArticle(articles, id);
  };

  public query func getArticleBySlug(slug : Text) : async ?Types.Article {
    ArticleLib.getArticleBySlug(articles, slugIndex, slug);
  };

  public query func listArticlesByCategory(
    category : Text,
    limit : Nat,
    offset : Nat,
  ) : async [Types.Article] {
    ArticleLib.listArticlesByCategory(articles, category, limit, offset);
  };

  public query func listLatestArticles(limit : Nat, offset : Nat) : async [Types.Article] {
    ArticleLib.listLatestArticles(articles, limit, offset);
  };

  public query func listFeaturedArticles(limit : Nat) : async [Types.Article] {
    ArticleLib.listFeaturedArticles(articles, limit);
  };

  public query func searchArticles(searchTerm : Text, limit : Nat) : async [Types.Article] {
    ArticleLib.searchArticles(articles, searchTerm, limit);
  };

  public shared func incrementViewCount(id : Common.ArticleId) : async () {
    ArticleLib.incrementViewCount(articles, id);
  };

  public query func listWriterArticles(
    writerId : Common.UserId,
    limit : Nat,
    offset : Nat,
  ) : async [Types.Article] {
    ArticleLib.listWriterArticles(articles, writerId, limit, offset);
  };

  public shared func deleteArticle(id : Common.ArticleId) : async Bool {
    ArticleLib.deleteArticle(articles, id);
  };
};
