// Classification types for user-submitted feedback and bug reports (Phase 5)
export enum FEEDBACK_CATEGORY {
    BUG_REPORT = 'BUG_REPORT',
    FEATURE_REQUEST = 'FEATURE_REQUEST',
    GENERAL_FEEDBACK = 'GENERAL_FEEDBACK',
    OTHER = 'OTHER',
}

// Triage status for user feedback entries persisted in MongoDB (Phase 5)
export enum FEEDBACK_STATUS {
    NEW = 'NEW',
    IN_REVIEW = 'IN_REVIEW',
    RESOLVED = 'RESOLVED',
    CLOSED = 'CLOSED',
}
