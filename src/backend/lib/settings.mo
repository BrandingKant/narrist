import Blog "../types/blog";

module {
  public type PlatformSettings = Blog.PlatformSettings;

  public func defaults() : PlatformSettings {
    {
      revenueSplitWriterPercent = 0.30;
      platformName = "Narrist";
      sitemapEnabled = true;
    };
  };

  public func applyUpdate(
    current : PlatformSettings,
    revenueSplitWriterPercent : ?Float,
    platformName : ?Text,
    sitemapEnabled : ?Bool,
  ) : PlatformSettings {
    {
      current with
      revenueSplitWriterPercent = switch (revenueSplitWriterPercent) {
        case (?v) v;
        case null current.revenueSplitWriterPercent;
      };
      platformName = switch (platformName) {
        case (?v) v;
        case null current.platformName;
      };
      sitemapEnabled = switch (sitemapEnabled) {
        case (?v) v;
        case null current.sitemapEnabled;
      };
    };
  };
};
