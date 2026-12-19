import { BaseEntity } from '../common/index.js';
import { ERROR_LOG_SEVERITY, ERROR_LOG_SOURCE } from './observability.enums.js';

// Safe, non-PII diagnostic metadata stored alongside an error record (Phase 2)
export interface ErrorLogContext {
    userId?: string | undefined;
    accountId?: string | undefined;
    jobId?: string | undefined;
    queueName?: string | undefined;
    method?: string | undefined;
    path?: string | undefined;
    pageUrl?: string | undefined;
    userAgent?: string | undefined;
    extra?: Record<string, string | number | boolean> | undefined;
}

// Persistent MongoDB error log entity for post-mortem debugging (Phase 2)
export interface ErrorLogAttributes extends BaseEntity {
    traceId?: string | undefined;
    fingerprint: string;
    source: ERROR_LOG_SOURCE;
    severity: ERROR_LOG_SEVERITY;
    module: string;
    errorCode: string;
    httpStatus?: number | undefined;
    message: string;
    stack?: string | undefined;
    context?: ErrorLogContext | undefined;
    environment: string;
    appVersion: string;
    resolved: boolean;
    occurrenceCount: number;
    lastOccurredAt: number;
}

// Request payload sent by Frontend ErrorBoundary to log unexpected UI crashes (Phase 2)
export interface ReportClientErrorPayload {
    message: string;
    stack?: string | undefined;
    componentStack?: string | undefined;
    traceId?: string | undefined;
    pageUrl: string;
    appVersion: string;
}

// Response payload acknowledging client error persistence (Phase 2)
export interface ReportClientErrorResponse {
    status: boolean;
    traceId: string;
    logged: boolean;
}

// Payload accepted by ITransactionalMailer implementations for alerts & feedback (Phase 2)
export interface SendTransactionalEmailParams {
    to: string | string[];
    subject: string;
    html: string;
    text: string;
    replyTo?: string | undefined;
}
