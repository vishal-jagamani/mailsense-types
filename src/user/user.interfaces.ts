import { BaseEntity } from '../common/common.interfaces.js';
import { ACCOUNT_SYNC_MODE } from './user.enums.js';

export interface UserAccountSyncSettings {
    globalAutoSync: boolean;
    syncMode: ACCOUNT_SYNC_MODE;
    globalSyncInterval: number;
    defaultSyncInterval: number;
}

// Granular sub-feature toggles
export interface UserAIFeatureSettings {
    categorization: boolean;
    priorityScoring: boolean;
    summarization: boolean;
    suggestedReplies: boolean;
}

// Global and granular user AI preferences
export interface UserAISettings {
    enabled: boolean;
    features: UserAIFeatureSettings;
    disabledAccountIds: string[];
    consentGivenAt?: Date;
}

export interface UserAccountSettings {
    syncSettings: UserAccountSyncSettings;
    // Future additions: defaultAccountId?, signature?, etc.
}

// Request payload for updating AI user preferences
export interface UpdateUserAISettingsPayload {
    enabled?: boolean;
    features?: Partial<UserAIFeatureSettings>;
    disabledAccountIds?: string[];
}

// Response envelope for user AI settings retrieval
export interface GetUserAISettingsResponse {
    settings: UserAISettings;
    globalFeatureFlag: boolean;
}

export interface UserSettings extends BaseEntity {
    userId: string;
    account: UserAccountSettings;
    ai?: UserAISettings;
}

// User entity representation
export interface User {
    id: string;
    name: string;
    email: string;
    profilePicture?: string | undefined;
}

// Detailed Auth0 user profile payload object (Remediated in Phase 1 — zero unknown/inline types)
// Named Auth0 identity entry replacing inline object array in UserDetailsObject (Phase 1)
export interface Auth0UserIdentity {
    connection: string;
    provider: string;
    user_id: string;
    isSocial: boolean;
}

// Named Auth0 user_metadata schema replacing Record<string, unknown> and inline object types (Phase 1)
export interface Auth0UserMetadata {
    phone_number?: string | undefined;
    preferred_locale?: string | undefined;
    marketing_consent?: boolean | undefined;
}

export interface UserDetailsObject {
    created_at: string;
    email: string;
    email_verified: boolean;
    identities: Auth0UserIdentity[];
    name: string;
    nickname: string;
    picture: string;
    updated_at: string;
    user_id: string;
    user_metadata: Auth0UserMetadata;
    last_ip: string;
    last_login: string;
    logins_count: number;
}

// User profile settings data structure (Remediated in Phase 1 — zero inline object types)
export interface ProfileSettingsDataObject {
    nickname: string;
    name: string;
    picture: string;
    email: string;
    email_verified: boolean;
    sub: string;
    user_metadata: Auth0UserMetadata;
}

// Response envelope for profile settings update
export interface UpdateUserProfileSettingsResponse {
    status: boolean;
    message: string;
    data: ProfileSettingsDataObject;
}

// Confirmed GDPR full user account wipe request payload (Phase 4)
export interface DeleteUserAccountRequest {
    confirmationText: string;
    reason?: string | undefined;
}

// Summary response returned after full user data deletion & OAuth revocation (Phase 4)
export interface DeleteUserAccountResponse {
    status: boolean;
    message: string;
    deletedAccountsCount: number;
    deletedEmailsCount: number;
}
