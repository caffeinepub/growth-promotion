import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile type
  public type UserProfile = {
    name : Text;
    accountType : ?Account; // Optional: creator or brand
  };

  public type Account = { #creator; #brand };

  // Type definitions for forms
  public type CreatorRegistrationForm = {
    name : Text;
    instagramUsername : Text;
    followers : Nat;
    category : Text;
    price : Nat;
    whatsapp : Text;
  };

  public type BrandEnquiryForm = {
    brandName : Text;
    budget : Nat;
    promotionType : Text;
    targetAudience : Text;
    contact : Text;
  };

  type BrandEnquiryWithId = {
    id : Nat;
    form : BrandEnquiryForm;
  };

  // Persistent storage
  let userProfiles = Map.empty<Principal, UserProfile>();
  let creatorRegistrations = Map.empty<Principal, CreatorRegistrationForm>();
  let brandEnquiries = Map.empty<Principal, BrandEnquiryWithId>();
  var brandEnquiryCounter = 0;

  // User profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Creator registration submission
  public shared ({ caller }) func submitCreatorRegistration(form : CreatorRegistrationForm) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be a registered user to submit creator registration");
    };
    creatorRegistrations.add(caller, form);
  };

  // Brand enquiry submission
  public shared ({ caller }) func submitBrandEnquiry(form : BrandEnquiryForm) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be a registered user to submit brand enquiry");
    };
    brandEnquiryCounter += 1;
    let enquiryWithId : BrandEnquiryWithId = {
      id = brandEnquiryCounter;
      form;
    };
    brandEnquiries.add(caller, enquiryWithId);
  };

  // Admin function to get all creator registrations
  public query ({ caller }) func getAllCreatorRegistrations() : async [CreatorRegistrationForm] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all creator registrations");
    };
    creatorRegistrations.values().toArray();
  };

  // Admin function to get all brand enquiries
  public query ({ caller }) func getAllBrandEnquiries() : async [BrandEnquiryWithId] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all brand enquiries");
    };
    brandEnquiries.values().toArray();
  };
};
