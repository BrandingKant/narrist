import Common "../types/common";
import Blog "../types/blog";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type RevenueEntry = Blog.RevenueEntry;
  public type RevenueEntryId = Common.RevenueEntryId;
  public type UserId = Common.UserId;
  public type ArticleId = Common.ArticleId;

  let writerSplitDefault : Float = 0.30;
  let platformSplitDefault : Float = 0.70;

  public func record(
    entries : List.List<RevenueEntry>,
    nextId : Nat,
    articleId : ArticleId,
    writerId : UserId,
    adRevenue : Float,
    period : Text,
    writerSplit : Float,
  ) : (RevenueEntry, Nat) {
    let platformSplit = 1.0 - writerSplit;
    let entry : RevenueEntry = {
      id = nextId;
      articleId;
      writerId;
      adRevenue;
      writerShare = adRevenue * writerSplit;
      platformShare = adRevenue * platformSplit;
      period;
      recordedAt = Time.now();
    };
    entries.add(entry);
    (entry, nextId + 1);
  };

  public func getByWriter(entries : List.List<RevenueEntry>, writerId : UserId) : [RevenueEntry] {
    entries.filter(func(e) { e.writerId == writerId }).toArray();
  };

  public func getByArticle(entries : List.List<RevenueEntry>, articleId : ArticleId) : [RevenueEntry] {
    entries.filter(func(e) { e.articleId == articleId }).toArray();
  };

  public func totalWriterEarnings(entries : List.List<RevenueEntry>, writerId : UserId) : Float {
    entries.foldLeft<Float, RevenueEntry>(
      0.0,
      func(acc, e) {
        if (e.writerId == writerId) { acc + e.writerShare } else { acc };
      },
    );
  };

  public func platformRevenue(entries : List.List<RevenueEntry>, period : ?Text) : Float {
    entries.foldLeft<Float, RevenueEntry>(
      0.0,
      func(acc, e) {
        let matchesPeriod = switch (period) {
          case (?p) e.period == p;
          case null true;
        };
        if (matchesPeriod) { acc + e.platformShare } else { acc };
      },
    );
  };

  public let defaultWriterSplit = writerSplitDefault;
  public let defaultPlatformSplit = platformSplitDefault;
};
