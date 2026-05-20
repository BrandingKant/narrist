import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import RolesLib "../lib/roles";

mixin (
  accessControlState : AccessControl.AccessControlState,
  rolesState : RolesLib.State,
) {
  public shared ({ caller }) func bootstrapAdmin(principal : Principal) : async Bool {
    RolesLib.bootstrapAdmin(rolesState, principal);
  };

  public shared ({ caller }) func assignRole(
    principal : Principal,
    role : Common.Role,
  ) : async Bool {
    RolesLib.assignRole(rolesState, caller, principal, role);
  };

  public query func getRole(principal : Principal) : async ?Common.Role {
    RolesLib.getRole(rolesState, principal);
  };

  public query func isAdmin(principal : Principal) : async Bool {
    RolesLib.isAdmin(rolesState, principal);
  };

  public query func isWriter(principal : Principal) : async Bool {
    RolesLib.isWriter(rolesState, principal);
  };
};
