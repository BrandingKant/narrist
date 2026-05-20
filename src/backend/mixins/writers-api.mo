import Types "../types/blog";
import Common "../types/common";
import WriterLib "../lib/writers";
import List "mo:core/List";
import Map "mo:core/Map";

mixin (
  writers : List.List<Types.Writer>,
  writerUsernameIndex : Map.Map<Text, Common.UserId>,
) {
  public shared func registerWriter(
    principal : Common.UserId,
    username : Text,
    displayName : Text,
    bio : ?Text,
    profilePhoto : ?Text,
    socialLinks : [Types.SocialLink],
    categories : [Text],
  ) : async Bool {
    WriterLib.registerWriter(
      writers,
      writerUsernameIndex,
      { principal; username; displayName; bio; profilePhoto; socialLinks; categories },
    );
  };

  public query func getWriter(principal : Common.UserId) : async ?Types.Writer {
    WriterLib.getWriter(writers, principal);
  };

  public query func getWriterByUsername(username : Text) : async ?Types.Writer {
    WriterLib.getWriterByUsername(writers, writerUsernameIndex, username);
  };

  public shared func updateWriter(
    principal : Common.UserId,
    updates : Types.WriterUpdates,
  ) : async Bool {
    WriterLib.updateWriter(writers, principal, updates);
  };

  public query func listWriters(limit : Nat, offset : Nat) : async [Types.Writer] {
    WriterLib.listWriters(writers, limit, offset);
  };
};
