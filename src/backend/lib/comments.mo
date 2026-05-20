import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Common "../types/common";
import Blog "../types/blog";

module {
  public type State = {
    comments : List.List<Blog.Comment>;
    nextId : { var value : Nat };
  };

  public func initState() : State {
    {
      comments = List.empty<Blog.Comment>();
      nextId = { var value = 1 };
    };
  };

  public func addComment(
    state : State,
    articleId : Common.ArticleId,
    authorId : ?Common.UserId,
    authorName : Text,
    body : Text,
    parentId : ?Common.CommentId,
  ) : Common.CommentId {
    let id = state.nextId.value;
    state.nextId.value += 1;
    let comment : Blog.Comment = {
      id;
      articleId;
      authorId;
      authorName;
      body;
      parentId;
      approved = false;
      createdAt = Time.now();
    };
    state.comments.add(comment);
    id;
  };

  public func approveComment(state : State, id : Common.CommentId) : Bool {
    var found = false;
    state.comments.mapInPlace(func(c : Blog.Comment) : Blog.Comment {
      if (c.id == id) {
        found := true;
        { c with approved = true };
      } else { c };
    });
    found;
  };

  public func rejectComment(state : State, id : Common.CommentId) : Bool {
    var found = false;
    state.comments.mapInPlace(func(c : Blog.Comment) : Blog.Comment {
      if (c.id == id) {
        found := true;
        { c with approved = false };
      } else { c };
    });
    found;
  };

  public func deleteComment(state : State, id : Common.CommentId) : Bool {
    let before = state.comments.size();
    let filtered = state.comments.filter(func(c : Blog.Comment) : Bool { c.id != id });
    state.comments.clear();
    state.comments.append(filtered);
    state.comments.size() < before;
  };

  public func listApprovedComments(state : State, articleId : Common.ArticleId) : [Blog.Comment] {
    state.comments.filter(func(c : Blog.Comment) : Bool {
      c.articleId == articleId and c.approved;
    }).toArray();
  };

  public func listPendingComments(
    state : State,
    articles : List.List<Blog.Article>,
    writerId : Common.UserId,
  ) : [Blog.Comment] {
    // collect articles authored by writerId
    let writerArticles = articles.filter(func(a : Blog.Article) : Bool {
      Principal.equal(a.authorId, writerId);
    });
    state.comments.filter(func(c : Blog.Comment) : Bool {
      if (c.approved) return false;
      writerArticles.find(func(a : Blog.Article) : Bool { a.id == c.articleId }) != null;
    }).toArray();
  };
};
