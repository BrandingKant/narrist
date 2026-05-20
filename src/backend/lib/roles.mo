import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Common "../types/common";
import Blog "../types/blog";

module {
  public type State = {
    roles : Map.Map<Principal, Blog.UserRole>;
    bootstrapped : { var value : Bool };
  };

  public func initState() : State {
    {
      roles = Map.empty<Principal, Blog.UserRole>();
      bootstrapped = { var value = false };
    };
  };

  public func bootstrapAdmin(state : State, caller : Principal) : Bool {
    if (state.bootstrapped.value) return false;
    state.bootstrapped.value := true;
    let entry : Blog.UserRole = {
      principal = caller;
      role = #Admin;
      createdAt = Time.now();
    };
    state.roles.add(caller, entry);
    true;
  };

  public func assignRole(
    state : State,
    caller : Principal,
    principal : Principal,
    role : Common.Role,
  ) : Bool {
    // Caller must be Admin
    switch (state.roles.get(caller)) {
      case (?entry) {
        if (entry.role != #Admin) return false;
      };
      case null { return false };
    };
    let newEntry : Blog.UserRole = {
      principal;
      role;
      createdAt = Time.now();
    };
    state.roles.add(principal, newEntry);
    true;
  };

  public func getRole(state : State, principal : Principal) : ?Common.Role {
    switch (state.roles.get(principal)) {
      case (?entry) ?entry.role;
      case null null;
    };
  };

  public func isAdmin(state : State, principal : Principal) : Bool {
    switch (state.roles.get(principal)) {
      case (?entry) entry.role == #Admin;
      case null false;
    };
  };

  public func isWriter(state : State, principal : Principal) : Bool {
    switch (state.roles.get(principal)) {
      case (?entry) entry.role == #Writer or entry.role == #Admin;
      case null false;
    };
  };
};
