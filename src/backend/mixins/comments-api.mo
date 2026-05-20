import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import Blog "../types/blog";
import CommentsLib "../lib/comments";

mixin (
  accessControlState : AccessControl.AccessControlState,
  commentsState : CommentsLib.State,
  articles : List.List<Blog.Article>,
) {
  func commentsCallerIsAdmin(caller : Principal) : Bool {
    switch (accessControlState.userRoles.get(caller)) {
      case (?#admin) true;
      case (_) false;
    };
  };

  public shared ({ caller }) func addComment(
    articleId : Common.ArticleId,
    authorId : ?Common.UserId,
    authorName : Text,
    body : Text,
    parentId : ?Common.CommentId,
  ) : async Common.CommentId {
    CommentsLib.addComment(commentsState, articleId, authorId, authorName, body, parentId);
  };

  public shared ({ caller }) func approveComment(id : Common.CommentId) : async Bool {
    if (not commentsCallerIsAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can approve comments");
    };
    CommentsLib.approveComment(commentsState, id);
  };

  public shared ({ caller }) func rejectComment(id : Common.CommentId) : async Bool {
    if (not commentsCallerIsAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can reject comments");
    };
    CommentsLib.rejectComment(commentsState, id);
  };

  public shared ({ caller }) func deleteComment(id : Common.CommentId) : async Bool {
    if (not commentsCallerIsAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can delete comments");
    };
    CommentsLib.deleteComment(commentsState, id);
  };

  public query func listApprovedComments(articleId : Common.ArticleId) : async [Blog.Comment] {
    CommentsLib.listApprovedComments(commentsState, articleId);
  };

  public query ({ caller }) func listPendingComments(writerId : Common.UserId) : async [Blog.Comment] {
    let isAdminCaller = commentsCallerIsAdmin(caller);
    let isOwner = Principal.equal(caller, writerId);
    if (not isAdminCaller and not isOwner) {
      Runtime.trap("Unauthorized: Can only view pending comments for your own articles");
    };
    CommentsLib.listPendingComments(commentsState, articles, writerId);
  };
};
