import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CreatorRegistrationForm {
    name: string;
    whatsapp: string;
    instagramUsername: string;
    category: string;
    price: bigint;
    followers: bigint;
}
export interface BrandEnquiryForm {
    contact: string;
    targetAudience: string;
    brandName: string;
    budget: bigint;
    promotionType: string;
}
export interface UserProfile {
    name: string;
    accountType?: Account;
}
export interface BrandEnquiryWithId {
    id: bigint;
    form: BrandEnquiryForm;
}
export enum Account {
    creator = "creator",
    brand = "brand"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllBrandEnquiries(): Promise<Array<BrandEnquiryWithId>>;
    getAllCreatorRegistrations(): Promise<Array<CreatorRegistrationForm>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitBrandEnquiry(form: BrandEnquiryForm): Promise<void>;
    submitCreatorRegistration(form: CreatorRegistrationForm): Promise<void>;
}
