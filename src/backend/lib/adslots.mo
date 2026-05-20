import Common "../types/common";
import Blog "../types/blog";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type AdSlot = Blog.AdSlot;
  public type AdSlotId = Common.AdSlotId;
  public type AdSlotPosition = Common.AdSlotPosition;

  public func create(
    slots : List.List<AdSlot>,
    nextId : Nat,
    name : Text,
    position : AdSlotPosition,
    adCode : Text,
    enabled : Bool,
  ) : (AdSlot, Nat) {
    let slot : AdSlot = {
      id = nextId;
      name;
      position;
      adCode;
      enabled;
      updatedAt = Time.now();
    };
    slots.add(slot);
    (slot, nextId + 1);
  };

  public func update(
    slots : List.List<AdSlot>,
    id : AdSlotId,
    name : ?Text,
    adCode : ?Text,
    enabled : ?Bool,
  ) : Bool {
    var found = false;
    slots.mapInPlace(func(slot) {
      if (slot.id == id) {
        found := true;
        {
          slot with
          name = switch (name) { case (?n) n; case null slot.name };
          adCode = switch (adCode) { case (?c) c; case null slot.adCode };
          enabled = switch (enabled) { case (?e) e; case null slot.enabled };
          updatedAt = Time.now();
        };
      } else { slot };
    });
    found;
  };

  public func get(slots : List.List<AdSlot>, id : AdSlotId) : ?AdSlot {
    slots.find(func(s) { s.id == id });
  };

  public func list(slots : List.List<AdSlot>) : [AdSlot] {
    slots.toArray();
  };

  public func listEnabled(slots : List.List<AdSlot>) : [AdSlot] {
    slots.filter(func(s) { s.enabled }).toArray();
  };

  public func delete(slots : List.List<AdSlot>, id : AdSlotId) : Bool {
    let sizeBefore = slots.size();
    let filtered = slots.filter(func(s) { s.id != id });
    slots.clear();
    slots.append(filtered);
    slots.size() < sizeBefore;
  };

  public func seedDefaults(slots : List.List<AdSlot>, nextId : Nat) : Nat {
    let positions : [AdSlotPosition] = [
      #Header,
      #Sidebar,
      #InlineTop,
      #InlineBottom,
      #Footer,
    ];
    let names : [Text] = [
      "Header Ad",
      "Sidebar Ad",
      "Inline Top Ad",
      "Inline Bottom Ad",
      "Footer Ad",
    ];
    var id = nextId;
    var i = 0;
    while (i < positions.size()) {
      let slot : AdSlot = {
        id;
        name = names[i];
        position = positions[i];
        adCode = "";
        enabled = false;
        updatedAt = Time.now();
      };
      slots.add(slot);
      id += 1;
      i += 1;
    };
    id;
  };
};
