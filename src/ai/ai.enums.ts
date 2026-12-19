// Pluggable AI Provider strategies
export enum AI_PROVIDER_NAME {
    GEMINI = 'gemini',
    OPENAI = 'openai',
    ANTHROPIC = 'anthropic',
    NOOP = 'noop',
}

// Specific AI feature toggles
export enum AI_FEATURE_KEY {
    CATEGORIZATION = 'categorization',
    PRIORITY_SCORING = 'priorityScoring',
    SUMMARIZATION = 'summarization',
    SUGGESTED_REPLIES = 'suggestedReplies',
}

// Discriminated status for AI background processing job outcomes
export enum AI_PROCESSING_STATUS {
    SUCCESS = 'SUCCESS',
    SKIPPED = 'SKIPPED',
    FAILED = 'FAILED',
    RATE_LIMITED = 'RATELIMITED',
}

// Lifecycle status persisted for AI job execution records in MongoDB (Phase 3)
export enum AI_JOB_STATUS {
    PENDING = 'PENDING',
    RUNNING = 'RUNNING',
    COMPLETED = 'COMPLETED',
    SKIPPED = 'SKIPPED',
    FAILED = 'FAILED',
    RATE_LIMITED = 'RATELIMITED',
}

// Discriminated operation trigger types for AI execution tracking (Phase 3)
export enum AI_OPERATION_TYPE {
    BACKGROUND_CLASSIFICATION = 'BACKGROUND_CLASSIFICATION',
    MANUAL_REPROCESS = 'MANUAL_REPROCESS',
    ON_DEMAND_SUMMARY = 'ON_DEMAND_SUMMARY',
    ON_DEMAND_SUGGESTIONS = 'ON_DEMAND_SUGGESTIONS',
}
