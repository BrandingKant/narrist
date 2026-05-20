import Types "../types/blog";
import Common "../types/common";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  public type Article = Types.Article;
  public type ArticleId = Common.ArticleId;

  public type ArticleInput = {
    authorId : Common.UserId;
    title : Text;
    slug : Text;
    body : Text;
    excerpt : Text;
    category : Text;
    tags : [Text];
    seoMeta : Types.SeoMeta;
    ogImage : ?Text;
    featuredImage : ?Text;
  };

  func estimateReadTime(body : Text) : Nat {
    let wordCount = body.size() / 5;
    let minutes = wordCount / 200;
    if (minutes < 1) 1 else minutes;
  };

  public func createArticle(
    articles : List.List<Article>,
    slugIndex : Map.Map<Text, ArticleId>,
    nextId : Nat,
    input : ArticleInput,
  ) : ArticleId {
    let now = Time.now();
    let article : Article = {
      id = nextId;
      authorId = input.authorId;
      title = input.title;
      slug = input.slug;
      body = input.body;
      excerpt = input.excerpt;
      featuredImage = input.featuredImage;
      category = input.category;
      tags = input.tags;
      status = #Draft;
      seoMeta = input.seoMeta;
      ogImage = input.ogImage;
      publishedAt = null;
      createdAt = now;
      updatedAt = now;
      viewCount = 0;
      readTimeMinutes = estimateReadTime(input.body);
    };
    articles.add(article);
    slugIndex.add(input.slug, nextId);
    nextId;
  };

  public func updateArticle(
    articles : List.List<Article>,
    slugIndex : Map.Map<Text, ArticleId>,
    id : ArticleId,
    updates : Types.ArticleUpdates,
  ) : Bool {
    var found = false;
    articles.mapInPlace(func(a : Article) : Article {
      if (a.id == id) {
        found := true;
        let newSlug = switch (updates.slug) { case (?s) s; case null a.slug };
        if (newSlug != a.slug) {
          slugIndex.remove(a.slug);
          slugIndex.add(newSlug, id);
        };
        {
          a with
          title = switch (updates.title) { case (?v) v; case null a.title };
          slug = newSlug;
          body = switch (updates.body) { case (?v) v; case null a.body };
          excerpt = switch (updates.excerpt) { case (?v) v; case null a.excerpt };
          category = switch (updates.category) { case (?v) v; case null a.category };
          tags = switch (updates.tags) { case (?v) v; case null a.tags };
          seoMeta = switch (updates.seoMeta) { case (?v) v; case null a.seoMeta };
          status = switch (updates.status) { case (?v) v; case null a.status };
          updatedAt = Time.now();
          readTimeMinutes = switch (updates.body) {
            case (?b) estimateReadTime(b);
            case null a.readTimeMinutes;
          };
        };
      } else { a };
    });
    found;
  };

  public func publishArticle(articles : List.List<Article>, id : ArticleId) : Bool {
    var found = false;
    let now = Time.now();
    articles.mapInPlace(func(a : Article) : Article {
      if (a.id == id) {
        found := true;
        { a with status = #Published; publishedAt = ?now; updatedAt = now };
      } else { a };
    });
    found;
  };

  public func getArticle(articles : List.List<Article>, id : ArticleId) : ?Article {
    articles.find(func(a : Article) : Bool { a.id == id });
  };

  public func getArticleBySlug(
    articles : List.List<Article>,
    slugIndex : Map.Map<Text, ArticleId>,
    slug : Text,
  ) : ?Article {
    switch (slugIndex.get(slug)) {
      case (?id) articles.find(func(a : Article) : Bool { a.id == id });
      case null null;
    };
  };

  public func listArticlesByCategory(
    articles : List.List<Article>,
    category : Text,
    limit : Nat,
    offset : Nat,
  ) : [Article] {
    let published = articles.filter(func(a : Article) : Bool {
      a.status == #Published and a.category == category
    });
    let sorted = published.sort(func(a : Article, b : Article) : { #less; #equal; #greater } {
      let ta = switch (a.publishedAt) { case (?t) t; case null a.createdAt };
      let tb = switch (b.publishedAt) { case (?t) t; case null b.createdAt };
      if (tb > ta) #less else if (tb < ta) #greater else #equal;
    });
    sorted.sliceToArray(offset, offset + limit);
  };

  public func listLatestArticles(
    articles : List.List<Article>,
    limit : Nat,
    offset : Nat,
  ) : [Article] {
    let published = articles.filter(func(a : Article) : Bool {
      a.status == #Published
    });
    let sorted = published.sort(func(a : Article, b : Article) : { #less; #equal; #greater } {
      let ta = switch (a.publishedAt) { case (?t) t; case null a.createdAt };
      let tb = switch (b.publishedAt) { case (?t) t; case null b.createdAt };
      if (tb > ta) #less else if (tb < ta) #greater else #equal;
    });
    sorted.sliceToArray(offset, offset + limit);
  };

  public func listFeaturedArticles(articles : List.List<Article>, limit : Nat) : [Article] {
    let published = articles.filter(func(a : Article) : Bool {
      a.status == #Published
    });
    let sorted = published.sort(func(a : Article, b : Article) : { #less; #equal; #greater } {
      if (b.viewCount > a.viewCount) #less
      else if (b.viewCount < a.viewCount) #greater
      else #equal;
    });
    sorted.sliceToArray(0, limit);
  };

  public func searchArticles(
    articles : List.List<Article>,
    searchTerm : Text,
    limit : Nat,
  ) : [Article] {
    let q = searchTerm.toLower();
    let results = articles.filter(func(a : Article) : Bool {
      a.status == #Published and (
        a.title.toLower().contains(#text q) or
        a.excerpt.toLower().contains(#text q) or
        a.body.toLower().contains(#text q)
      );
    });
    results.sliceToArray(0, limit);
  };

  public func incrementViewCount(articles : List.List<Article>, id : ArticleId) {
    articles.mapInPlace(func(a : Article) : Article {
      if (a.id == id) { { a with viewCount = a.viewCount + 1 } } else { a };
    });
  };

  public func listWriterArticles(
    articles : List.List<Article>,
    writerId : Common.UserId,
    limit : Nat,
    offset : Nat,
  ) : [Article] {
    let writerArticles = articles.filter(func(a : Article) : Bool {
      Principal.equal(a.authorId, writerId)
    });
    let sorted = writerArticles.sort(func(a : Article, b : Article) : { #less; #equal; #greater } {
      if (b.createdAt > a.createdAt) #less
      else if (b.createdAt < a.createdAt) #greater
      else #equal;
    });
    sorted.sliceToArray(offset, offset + limit);
  };

  public func deleteArticle(articles : List.List<Article>, id : ArticleId) : Bool {
    var found = false;
    articles.mapInPlace(func(a : Article) : Article {
      if (a.id == id) {
        found := true;
        { a with status = #Archived; updatedAt = Time.now() };
      } else { a };
    });
    found;
  };
};
