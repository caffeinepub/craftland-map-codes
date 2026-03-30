import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Time = bigint;
export interface MapCode {
    id: bigint;
    title: string;
    mapCode: string;
    websiteUrl?: string;
    owner: Principal;
    createdAt: Time;
    description?: string;
    image?: ExternalBlob;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    create(title: string, mapCode: string, description: string | null, image: ExternalBlob | null, websiteUrl: string | null): Promise<MapCode>;
    delete_(id: bigint): Promise<void>;
    getAll(): Promise<Array<MapCode>>;
    getById(id: bigint): Promise<MapCode>;
    getCallerUserRole(): Promise<UserRole>;
    isCallerAdmin(): Promise<boolean>;
}
