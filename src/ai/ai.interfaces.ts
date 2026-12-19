import { BaseEntity } from '../common/common.interfaces.js';
import { EMAIL_AI_CATEGORY, EMAIL_AI_PRIORITY } from '../emails/emails.enums.js';
import { SuggestedReplyItem } from '../emails/emails.interfaces.js';
import { AI_JOB_STATUS, AI_OPERATION_TYPE, AI_PROVIDER_NAME } from './ai.enums.js';

// Token usage metrics returned by LLM providers (Phase 3)
export interface AiTokenUsage {
    inputTokens: number;
    outputTokens: number;
    totalTokens: number;
    cachedTokens?: number;
}

// Input parameter for email classification & priority scoring
export interface AiClassifyEmailParams {
    subject: string;
    from: string;
    to: string[];
    bodyPlain: string;
    receivedAt: Date;
}

// Result of classification & scoring (Extended in Phase 3 with telemetry)
export interface AiClassifyEmailResult {
    category: EMAIL_AI_CATEGORY;
    priority: EMAIL_AI_PRIORITY;
    summary: string;
    tags: string[];
    confidence: number;
    tokenUsage?: AiTokenUsage;
    modelName?: string;
}

// Input message item for thread summarization
export interface AiThreadMessageInput {
    from: string;
    date: Date;
    bodyPlain: string;
}

// Input parameter for thread summarization
export interface AiSummarizeThreadParams {
    threadSubject: string;
    messages: AiThreadMessageInput[];
}

// Result of thread summarization (Extended in Phase 3 with telemetry)
export interface AiSummarizeThreadResult {
    summary: string;
    keyPoints: string[];
    actionItems: string[];
    tokenUsage?: AiTokenUsage;
    modelName?: string;
}

// Input parameter for suggested replies
export interface AiSuggestedRepliesParams {
    subject: string;
    from: string;
    to: string[];
    bodyPlain: string;
    receivedAt: Date;
    recentMessages?: AiThreadMessageInput[];
}

// Result of suggested replies (Extended in Phase 3 with telemetry)
export interface AiSuggestedRepliesResult {
    suggestions: SuggestedReplyItem[];
    tokenUsage?: AiTokenUsage;
    modelName?: string;
}

// Main AI Processing Job entity model for AI worker jobs and on-demand inferences (Phase 3)
export interface AiProcessingJobAttributes extends BaseEntity {
    userId: string;
    accountId: string;
    emailId: string;
    bullJobId?: string | undefined;
    operationType: AI_OPERATION_TYPE;
    status: AI_JOB_STATUS;
    provider: AI_PROVIDER_NAME;
    modelName: string;
    startedAt: number;
    completedAt: number;
    processingDurationMs: number;
    tokenUsage: AiTokenUsage;
    estimatedCostUsd?: number | undefined;
    skippedReason?: string | undefined;
    errorMessage?: string | undefined;
    errorCode?: string | undefined;
    attemptCount: number;
    traceId?: string | undefined;
}
