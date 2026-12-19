// Runtime origin of a persisted error event (Phase 2)
export enum ERROR_LOG_SOURCE {
    BACKEND_API = 'BACKEND_API',
    BACKEND_WORKER = 'BACKEND_WORKER',
    BACKEND_SYSTEM = 'BACKEND_SYSTEM',
    FRONTEND_CLIENT = 'FRONTEND_CLIENT',
}

// Alert severity tiers for persisted errors and email notifications (Phase 2)
export enum ERROR_LOG_SEVERITY {
    WARN = 'WARN',
    ERROR = 'ERROR',
    CRITICAL = 'CRITICAL',
}

// Transactional email provider strategy identifiers for admin alerts & feedback (Phase 2)
export enum TRANSACTIONAL_MAILER_PROVIDER {
    RESEND = 'RESEND',
    SMTP = 'SMTP',
    NOOP = 'NOOP',
}
