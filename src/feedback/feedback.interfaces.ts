import { BaseEntity } from '../common/index.js';
import { FEEDBACK_CATEGORY, FEEDBACK_STATUS } from './feedback.enums.js';

// Optional client diagnostic metadata attached with bug reports (Phase 5)
export interface FeedbackDiagnostics {
    pageUrl: string;
    appVersion: string;
    userAgent?: string | undefined;
    traceId?: string | undefined;
}

// Main Feedback entity model for Persistent feedback entity stored in MongoDB (Phase 5)
export interface FeedbackAttributes extends BaseEntity {
    userId: string;
    userEmail: string;
    category: FEEDBACK_CATEGORY;
    title: string;
    description: string;
    diagnostics?: FeedbackDiagnostics | undefined;
    status: FEEDBACK_STATUS;
    emailDispatched: boolean;
}

// API request payload for submitting in-app feedback or bug reports (Phase 5)
export interface CreateFeedbackPayload {
    category: FEEDBACK_CATEGORY;
    title: string;
    description: string;
    contactEmail?: string | undefined;
    diagnostics?: FeedbackDiagnostics | undefined;
}

// API response envelope confirming feedback persistence & notification (Phase 5)
export interface CreateFeedbackResponse {
    status: boolean;
    message: string;
    feedbackId: string;
}
