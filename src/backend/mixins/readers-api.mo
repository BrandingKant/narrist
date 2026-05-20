import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import Blog "../types/blog";
import ReadersLib "../lib/readers";

mixin (
  accessControlState : AccessControl.AccessControlState,
  readersState : ReadersLib.State,
) {
  func readersCallerIsAdmin(caller : Principal) : Bool {
    switch (accessControlState.userRoles.get(caller)) {
      case (?#admin) true;
      case (_) false;
    };
  };

  public shared ({ caller }) func createReader(principal : Principal) : async Bool {
    ReadersLib.createReader(readersState, principal);
  };

  public query ({ caller }) func getReader(principal : Principal) : async ?Blog.Reader {
    ReadersLib.getReader(readersState, principal);
  };

  public shared ({ caller }) func updateReader(
    principal : Principal,
    bio : ?Text,
    themePreference : ?Blog.ThemePreference,
  ) : async Bool {
    if (not Principal.equal(caller, principal) and not readersCallerIsAdmin(caller)) {
      Runtime.trap("Unauthorized: Can only update your own reader profile");
    };
    ReadersLib.updateReader(readersState, principal, bio, themePreference);
  };

  public shared ({ caller }) func addToReadHistory(
    principal : Principal,
    articleId : Common.ArticleId,
  ) : async () {
    ReadersLib.addToReadHistory(readersState, principal, articleId);
  };

  public shared ({ caller }) func saveArticle(
    principal : Principal,
    articleId : Common.ArticleId,
  ) : async Bool {
    ReadersLib.saveArticle(readersState, principal, articleId);
  };

  public shared ({ caller }) func removeSavedArticle(
    principal : Principal,
    articleId : Common.ArticleId,
  ) : async Bool {
    ReadersLib.removeSavedArticle(readersState, principal, articleId);
  };

  public shared ({ caller }) func followWriter(
    principal : Principal,
    writerId : Common.UserId,
  ) : async Bool {
    ReadersLib.followWriter(readersState, principal, writerId);
  };

  public shared ({ caller }) func unfollowWriter(
    principal : Principal,
    writerId : Common.UserId,
  ) : async Bool {
    ReadersLib.unfollowWriter(readersState, principal, writerId);
  };

  public query func listFollowedWriters(principal : Principal) : async [Blog.Writer] {
    ReadersLib.listFollowedWriters(readersState, principal);
  };
};
