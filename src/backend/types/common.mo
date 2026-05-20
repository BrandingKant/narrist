module {
  public type UserId = Principal;
  public type ArticleId = Nat;
  public type CategoryId = Nat;
  public type CommentId = Nat;
  public type AdSlotId = Nat;
  public type RevenueEntryId = Nat;
  public type Timestamp = Int;

  public type ArticleStatus = {
    #Draft;
    #Scheduled;
    #Published;
    #Archived;
  };

  public type AdSlotPosition = {
    #Header;
    #Sidebar;
    #InlineTop;
    #InlineBottom;
    #Footer;
  };

  public type Role = {
    #Reader;
    #Writer;
    #Admin;
  };
};
