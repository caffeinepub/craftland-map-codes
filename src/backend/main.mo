import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Array "mo:core/Array";


import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";


actor {
  type MapCode = {
    id : Nat;
    owner : Principal;
    title : Text;
    mapCode : Text;
    description : ?Text;
    createdAt : Time.Time;
    image : ?Storage.ExternalBlob;
    websiteUrl : ?Text;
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

  // Keep accessControlState to preserve stable variable compatibility with previous version
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // create and delete are now open (no admin check) -- access control handled by frontend PIN
  public shared ({ caller }) func create(title : Text, mapCode : Text, description : ?Text, image : ?Storage.ExternalBlob, websiteUrl : ?Text) : async MapCode {
    let id = getNextId();
    let newEntry : MapCode = {
      id;
      owner = caller;
      title;
      mapCode;
      description;
      createdAt = Time.now();
      image;
      websiteUrl;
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
      case (_) { mapCodes.remove(id) };
    };
  };

  include MixinStorage();
};
