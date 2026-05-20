import Common "../types/common";
import Blog "../types/blog";
import AdSlotsLib "../lib/adslots";
import RevenueLib "../lib/revenue";
import SettingsLib "../lib/settings";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

mixin (
  adSlots : List.List<Blog.AdSlot>,
  revenueEntries : List.List<Blog.RevenueEntry>,
  state : Blog.AdsRevenueState,
  adminPrincipal : Common.UserId,
) {
  // ---- Ad Slots ----

  public shared func createAdSlot(
    name : Text,
    position : Common.AdSlotPosition,
    adCode : Text,
    enabled : Bool,
  ) : async Common.AdSlotId {
    let (slot, newId) = AdSlotsLib.create(adSlots, state.nextAdSlotId, name, position, adCode, enabled);
    state.nextAdSlotId := newId;
    slot.id;
  };

  public shared func updateAdSlot(
    id : Common.AdSlotId,
    name : ?Text,
    adCode : ?Text,
    enabled : ?Bool,
  ) : async Bool {
    AdSlotsLib.update(adSlots, id, name, adCode, enabled);
  };

  public query func getAdSlot(id : Common.AdSlotId) : async ?Blog.AdSlot {
    AdSlotsLib.get(adSlots, id);
  };

  public query func listAdSlots() : async [Blog.AdSlot] {
    AdSlotsLib.list(adSlots);
  };

  public query func listEnabledAdSlots() : async [Blog.AdSlot] {
    AdSlotsLib.listEnabled(adSlots);
  };

  public shared func deleteAdSlot(id : Common.AdSlotId) : async Bool {
    AdSlotsLib.delete(adSlots, id);
  };

  // ---- Revenue ----

  public shared func recordRevenue(
    articleId : Common.ArticleId,
    writerId : Common.UserId,
    adRevenue : Float,
    period : Text,
  ) : async Common.RevenueEntryId {
    let (entry, newId) = RevenueLib.record(
      revenueEntries,
      state.nextRevenueEntryId,
      articleId,
      writerId,
      adRevenue,
      period,
      state.platformSettings.revenueSplitWriterPercent,
    );
    state.nextRevenueEntryId := newId;
    entry.id;
  };

  public query func getWriterRevenue(writerId : Common.UserId) : async [Blog.RevenueEntry] {
    RevenueLib.getByWriter(revenueEntries, writerId);
  };

  public query func getArticleRevenue(articleId : Common.ArticleId) : async [Blog.RevenueEntry] {
    RevenueLib.getByArticle(revenueEntries, articleId);
  };

  public query func getTotalWriterEarnings(writerId : Common.UserId) : async Float {
    RevenueLib.totalWriterEarnings(revenueEntries, writerId);
  };

  public query func getPlatformRevenue(period : ?Text) : async Float {
    RevenueLib.platformRevenue(revenueEntries, period);
  };

  // ---- Settings ----

  public query func getSettings() : async Blog.PlatformSettings {
    state.platformSettings;
  };

  public shared ({ caller }) func updateSettings(
    revenueSplitWriterPercent : ?Float,
    platformName : ?Text,
    sitemapEnabled : ?Bool,
  ) : async Bool {
    if (caller != adminPrincipal) {
      Runtime.trap("Unauthorized: admin only");
    };
    state.platformSettings := SettingsLib.applyUpdate(
      state.platformSettings,
      revenueSplitWriterPercent,
      platformName,
      sitemapEnabled,
    );
    true;
  };
};
