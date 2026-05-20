import Types "../types/blog";
import Common "../types/common";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  public type Writer = Types.Writer;
  public type WriterId = Common.UserId;

  public type WriterInput = {
    principal : Common.UserId;
    username : Text;
    displayName : Text;
    bio : ?Text;
    profilePhoto : ?Text;
    socialLinks : [Types.SocialLink];
    categories : [Text];
  };

  public type WriterUpdates = {
    bio : ?Text;
    profilePhoto : ?Text;
    socialLinks : ?[Types.SocialLink];
    categories : ?[Text];
  };

  public func registerWriter(
    writers : List.List<Writer>,
    usernameIndex : Map.Map<Text, WriterId>,
    input : WriterInput,
  ) : Bool {
    // Prevent duplicate username or principal
    if (usernameIndex.containsKey(input.username)) {
      return false;
    };
    let existing = writers.find(func(w : Writer) : Bool {
      Principal.equal(w.id, input.principal)
    });
    switch (existing) {
      case (?_) return false;
      case null {};
    };
    let now = Time.now();
    let writer : Writer = {
      id = input.principal;
      username = input.username;
      displayName = input.displayName;
      bio = input.bio;
      profilePhoto = input.profilePhoto;
      socialLinks = input.socialLinks;
      categories = input.categories;
      verified = false;
      createdAt = now;
      totalEarnings = 0.0;
      articleCount = 0;
    };
    writers.add(writer);
    usernameIndex.add(input.username, input.principal);
    true;
  };

  public func getWriter(writers : List.List<Writer>, principal : Common.UserId) : ?Writer {
    writers.find(func(w : Writer) : Bool { Principal.equal(w.id, principal) });
  };

  public func getWriterByUsername(
    writers : List.List<Writer>,
    usernameIndex : Map.Map<Text, WriterId>,
    username : Text,
  ) : ?Writer {
    switch (usernameIndex.get(username)) {
      case (?p) writers.find(func(w : Writer) : Bool { Principal.equal(w.id, p) });
      case null null;
    };
  };

  public func updateWriter(
    writers : List.List<Writer>,
    principal : Common.UserId,
    updates : WriterUpdates,
  ) : Bool {
    var found = false;
    writers.mapInPlace(func(w : Writer) : Writer {
      if (Principal.equal(w.id, principal)) {
        found := true;
        {
          w with
          bio = switch (updates.bio) { case (?v) ?v; case null w.bio };
          profilePhoto = switch (updates.profilePhoto) { case (?v) ?v; case null w.profilePhoto };
          socialLinks = switch (updates.socialLinks) { case (?v) v; case null w.socialLinks };
          categories = switch (updates.categories) { case (?v) v; case null w.categories };
        };
      } else { w };
    });
    found;
  };

  public func listWriters(writers : List.List<Writer>, limit : Nat, offset : Nat) : [Writer] {
    writers.sliceToArray(offset, offset + limit);
  };

  public func incrementArticleCount(writers : List.List<Writer>, principal : Common.UserId) {
    writers.mapInPlace(func(w : Writer) : Writer {
      if (Principal.equal(w.id, principal)) {
        { w with articleCount = w.articleCount + 1 };
      } else { w };
    });
  };

  public func seedFounderAccount(
    writers : List.List<Writer>,
    usernameIndex : Map.Map<Text, WriterId>,
    founderPrincipal : Common.UserId,
  ) : Bool {
    registerWriter(
      writers,
      usernameIndex,
      {
        principal = founderPrincipal;
        username = "swamichavanofficial";
        displayName = "Swami Chavan (BrandingKant)";
        bio = ?"Founder of Narrist — storyteller, brand strategist, and digital creator.";
        profilePhoto = null;
        socialLinks = [];
        categories = ["Tech", "Lifestyle", "Finance", "Business", "Culture"];
      },
    );
  };
};
