import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Common "../types/common";
import Blog "../types/blog";

module {
  public type State = {
    readers : Map.Map<Principal, Blog.Reader>;
    writers : List.List<Blog.Writer>;
  };

  public func initState(writers : List.List<Blog.Writer>) : State {
    {
      readers = Map.empty<Principal, Blog.Reader>();
      writers;
    };
  };

  public func createReader(state : State, principal : Principal) : Bool {
    switch (state.readers.get(principal)) {
      case (?_) { false };
      case null {
        let reader : Blog.Reader = {
          id = principal;
          bio = null;
          readHistory = [];
          savedArticles = [];
          followedWriters = [];
          themePreference = #System;
          createdAt = Time.now();
        };
        state.readers.add(principal, reader);
        true;
      };
    };
  };

  public func getReader(state : State, principal : Principal) : ?Blog.Reader {
    state.readers.get(principal);
  };

  public func updateReader(
    state : State,
    principal : Principal,
    bio : ?Text,
    themePreference : ?Blog.ThemePreference,
  ) : Bool {
    switch (state.readers.get(principal)) {
      case null { false };
      case (?r) {
        let updated : Blog.Reader = {
          r with
          bio = switch (bio) { case (?b) ?b; case null r.bio };
          themePreference = switch (themePreference) {
            case (?t) t;
            case null r.themePreference;
          };
        };
        state.readers.add(principal, updated);
        true;
      };
    };
  };

  public func addToReadHistory(
    state : State,
    principal : Principal,
    articleId : Common.ArticleId,
  ) {
    switch (state.readers.get(principal)) {
      case null {};
      case (?r) {
        // Prepend articleId, deduplicate, cap at 50
        let newEntry = List.singleton<Common.ArticleId>(articleId);
        let rest = List.fromArray<Common.ArticleId>(r.readHistory).filter(
          func(id : Common.ArticleId) : Bool { id != articleId }
        );
        newEntry.append(rest);
        newEntry.truncate(50);
        let updated : Blog.Reader = { r with readHistory = newEntry.toArray() };
        state.readers.add(principal, updated);
      };
    };
  };

  public func saveArticle(
    state : State,
    principal : Principal,
    articleId : Common.ArticleId,
  ) : Bool {
    switch (state.readers.get(principal)) {
      case null { false };
      case (?r) {
        let saved = List.fromArray<Common.ArticleId>(r.savedArticles);
        if (saved.find(func(id : Common.ArticleId) : Bool { id == articleId }) != null) {
          return false;
        };
        saved.add(articleId);
        let updated : Blog.Reader = { r with savedArticles = saved.toArray() };
        state.readers.add(principal, updated);
        true;
      };
    };
  };

  public func removeSavedArticle(
    state : State,
    principal : Principal,
    articleId : Common.ArticleId,
  ) : Bool {
    switch (state.readers.get(principal)) {
      case null { false };
      case (?r) {
        let saved = List.fromArray<Common.ArticleId>(r.savedArticles);
        let before = saved.size();
        let filtered = saved.filter(func(id : Common.ArticleId) : Bool { id != articleId });
        if (filtered.size() == before) return false;
        let updated : Blog.Reader = { r with savedArticles = filtered.toArray() };
        state.readers.add(principal, updated);
        true;
      };
    };
  };

  public func followWriter(
    state : State,
    principal : Principal,
    writerId : Common.UserId,
  ) : Bool {
    switch (state.readers.get(principal)) {
      case null { false };
      case (?r) {
        let followed = List.fromArray(r.followedWriters);
        if (followed.find(func(id : Common.UserId) : Bool { Principal.equal(id, writerId) }) != null) {
          return false;
        };
        followed.add(writerId);
        let updated : Blog.Reader = { r with followedWriters = followed.toArray() };
        state.readers.add(principal, updated);
        true;
      };
    };
  };

  public func unfollowWriter(
    state : State,
    principal : Principal,
    writerId : Common.UserId,
  ) : Bool {
    switch (state.readers.get(principal)) {
      case null { false };
      case (?r) {
        let followed = List.fromArray(r.followedWriters);
        let before = followed.size();
        let filtered = followed.filter(func(id : Common.UserId) : Bool {
          not Principal.equal(id, writerId);
        });
        if (filtered.size() == before) return false;
        let updated : Blog.Reader = { r with followedWriters = filtered.toArray() };
        state.readers.add(principal, updated);
        true;
      };
    };
  };

  public func listFollowedWriters(
    state : State,
    principal : Principal,
  ) : [Blog.Writer] {
    switch (state.readers.get(principal)) {
      case null { [] };
      case (?r) {
        List.fromArray<Common.UserId>(r.followedWriters).filterMap<Common.UserId, Blog.Writer>(
          func(wid : Common.UserId) : ?Blog.Writer {
            state.writers.find(func(w : Blog.Writer) : Bool { Principal.equal(w.id, wid) })
          }
        ).toArray();
      };
    };
  };
};
