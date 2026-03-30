import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";

import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

// extends actor with persistent data migration capability (see migration.mo)

actor {
  // Immutable type for entries
  type MapCode = {
    id : Nat;
    owner : Principal;
    title : Text;
    mapCode : Text;
    description : ?Text;
    createdAt : Time.Time;
    image : ?Storage.ExternalBlob;
  };

  module MapCode {
    public func compare(a : MapCode, b : MapCode) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  var nextId = 0;
  let mapCodes = Map.empty<Nat, MapCode>();

  func getNextId() : Nat {
    let id = nextId;
    nextId += 1;
    id;
  };

  public shared ({ caller }) func create(title : Text, mapCode : Text, description : ?Text, image : ?Storage.ExternalBlob) : async MapCode {
    let id = getNextId();
    let newEntry : MapCode = {
      id;
      owner = caller;
      title;
      mapCode;
      description;
      createdAt = Time.now();
      image;
    };
    mapCodes.add(id, newEntry);
    newEntry;
  };

  public query ({ caller }) func getById(id : Nat) : async MapCode {
    switch (mapCodes.get(id)) {
      case (null) { Runtime.trap("Entry does not exist") };
      case (?mapCode) { mapCode };
    };
  };

  public query ({ caller }) func getAll() : async [MapCode] {
    mapCodes.values().toArray().sort();
  };

  public shared ({ caller }) func delete(id : Nat) : async () {
    switch (mapCodes.get(id)) {
      case (null) { Runtime.trap("Entry does not exist") };
      case (?mapCode) {
        if (caller != mapCode.owner) {
          Runtime.trap("Only the owner can delete this entry");
        };
        mapCodes.remove(id);
      };
    };
  };

  include MixinStorage();
};
