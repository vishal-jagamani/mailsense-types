# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.9.0] - 2026-11-25

### Added

- AI Telemetry contracts under `src/ai/`: `AI_JOB_STATUS`, `AI_OPERATION_TYPE`, `AiTokenUsage`, and `AiProcessingJobAttributes` for tracking MongoDB AI job runs and token consumption.
- Observability & persistent error contracts under `src/observability/`: `ERROR_LOG_SOURCE`, `ERROR_LOG_SEVERITY`, `TRANSACTIONAL_MAILER_PROVIDER`, `ErrorLogContext`, `ErrorLogAttributes`, `ReportClientErrorPayload`, `ReportClientErrorResponse`, and `SendTransactionalEmailParams`.
- User feedback & bug reporting contracts under `src/feedback/`: `FEEDBACK_CATEGORY`, `FEEDBACK_STATUS`, `FeedbackDiagnostics`, `FeedbackAttributes`, `CreateFeedbackPayload`, and `CreateFeedbackResponse`.
- GDPR full account deletion contracts (`DeleteUserAccountRequest`, `DeleteUserAccountResponse`) and named Auth0 metadata types (`Auth0UserIdentity`, `Auth0UserMetadata`) under `src/user/`.

### Changed

- Extended `AiClassifyEmailResult`, `AiSummarizeThreadResult`, `AiSuggestedRepliesResult`, and `AIProcessingJobResult` with optional `tokenUsage` and `modelName` telemetry fields.
- Replaced `Record<string, unknown>` and inline object signatures in `UserDetailsObject` and `ProfileSettingsDataObject` with `Auth0UserIdentity` and `Auth0UserMetadata`.
- Registered `./observability` and `./feedback` subpath exports in `package.json`, `tsup.config.ts`, and `src/index.ts`.

## [1.8.0] - 2026-11-24

### Added

- `EMAIL_AI_CATEGORY` enum defining smart categorization classifications (`work`, `personal`, `finance`, `social`, `promotions`, `updates`, `general`).
- `EMAIL_AI_PRIORITY` enum defining inbox triage priority levels (`critical`, `high`, `normal`, `low`).
- `SUGGESTED_REPLY_TONE` enum defining tone variants for suggested replies (`formal`, `casual`, `concise`).
- `AI_PROVIDER_NAME` enum defining pluggable AI strategies (`gemini`, `openai`, `anthropic`, `noop`).
- `AI_FEATURE_KEY` enum defining granular sub-feature toggles (`categorization`, `priorityScoring`, `summarization`, `suggestedReplies`).
- `AI_PROCESSING_STATUS` enum defining discriminated background job outcomes (`success`, `skipped`, `failed`, `rateLimited`).
- Provider strategy contracts under `src/ai/`: `AiClassifyEmailParams`, `AiClassifyEmailResult`, `AiThreadMessageInput`, `AiSummarizeThreadParams`, `AiSummarizeThreadResult`, `AiSuggestedRepliesParams`, and `AiSuggestedRepliesResult`.
- `EmailAiMetadata` interface containing unified classification, priority, summary, tags, and confidence metrics.
- `GetEmailSummaryResponse` and `SuggestedReplyItem` / `GetSuggestedRepliesResponse` interfaces for on-demand AI endpoints.
- `UserAIFeatureSettings`, `UserAISettings`, `UpdateUserAISettingsPayload`, and `GetUserAISettingsResponse` for AI settings and privacy management.
- `AIProcessingJobPayload` and `AIProcessingJobResult` contracts for BullMQ queue workers.

### Changed

- Extended `EmailAttributes` with optional `aiCategory`, `aiPriority`, `aiSummary`, `aiTags`, `aiProcessedAt`, and `aiProvider`.
- Additively extended `EmailListDTO` with `aiCategory`, `aiPriority`, and `aiSummary` for list view rendering while preserving all existing fields.
- Extended `Filter` and `GetAllEmailsFilters` with `aiCategory` and `aiPriority` filter fields.
- Extended `UserSettings` entity with `ai: UserAISettings` configuration.

## [1.7.1] - 2026-11-17

### Changed

- `SanitizedAccountAttributes` in `src/accounts/accounts.interfaces.ts`: Normalized property names to align with `AccountAttributes` (`email` -> `emailAddress`, `isEnabled` -> `active`, `lastSyncedAt?: Date` -> `lastSyncedAt?: number`, `syncFrequency?: string` -> `syncInterval?: number`), and removed unused/unpopulated fields (`name`, `syncHistory`, `metrics`).

## [1.7.0] - 2026-11-13

### Added

- Domain enum `ATTACHMENT_STATUS` in `src/attachments/attachments.enums.ts`.
- Interface `StagedAttachmentSummaryDTO` in `src/attachments/attachments.interfaces.ts`.
- Interface `UploadStagedAttachmentPayload` in `src/attachments/attachments.interfaces.ts`.
- Interfaces `UpdateDraftPayload` and `DraftEndpointParams` in `src/drafts/drafts.interfaces.ts`.
- Interfaces `FilterAccountOption` and `FilterFolderOption` in `src/emails/emails.interfaces.ts`.

### Changed

- `UploadAttachmentResponse`: Replaced inline object definition with named `StagedAttachmentSummaryDTO`.
- `GetFiltersResponse`: Replaced inline object arrays with `FilterAccountOption[]` and `FilterFolderOption[]`.
- `StagedAttachmentAttributes`: Updated `status` field to use `ATTACHMENT_STATUS` enum instead of string union.

## [1.6.1] - 2026-10-16

### Added

- Added `BatchEmailActionRequest`, `EmailEndpointParams`, and `EmailAttachmentEndpointParams` in `emails.interfaces.ts` for standardized route parameters.
- Added `FolderSyncRequestParams`, `CreateFolderPayload`, and `FolderEndpointParams` in `folders.interfaces.ts` for multi-tenant folder operations.
- Enforced strict zero-inline-types compliance across all exported API contracts.

## [1.6.0] - 2026-09-27

### Added

- `EmailMoveParams`, `EmailStarParams`, `EmailUnreadParams`, `EmailDeleteParams`, `EmailArchiveParams` action interfaces in `src/emails/emails.interfaces.ts` eliminating inline object types.
- `PerAccountActionContext` in `src/emails/emails.interfaces.ts` for batch multi-account processing.
- `UpdateAccountSettingsRequest` in `src/accounts/accounts.interfaces.ts` for account settings mutations.
- `ConfigurationErrorContext` in `src/common/common.interfaces.ts` for typed infrastructure configuration error reporting.

### Changed

- `EmailAttributes.to`, `cc`, and `bcc` normalized strictly to `string[]` (previously `string[] | string`), eliminating ambiguous union branches.
- `EmailListDTO.to`, `cc`, and `bcc` normalized strictly to `string[]`.
- `GetAccountsResponse.data` updated to return `SanitizedAccountAttributes[]` instead of `AccountAttributes[]` to prevent leaking encrypted token metadata.

## [1.5.0] - 2026-09-26

### Added

- **Events:** Added `SYSTEM_EVENT.EMAIL_BATCH_SYNCED` enum member and `EmailBatchSyncedPayload` interface for post-sync AI event pipeline integration (`ARCH-NEXT-02`).
- **Events:** Bound `[SYSTEM_EVENT.EMAIL_BATCH_SYNCED]` inside `SystemEventPayloads` registry contract.
- **Common:** Added `KEYBOARD_SHORTCUT_ACTION` enum representing standardized email navigation and action commands (`UI-NEXT-02`).
- **Common:** Added `KeyboardShortcutDefinition` and `KeyboardShortcutGroup` interfaces for type-safe keyboard shortcut binding and modal rendering.

## [1.4.1] - 2026-09-21

### Added

- `SanitizedAccountAttributes` interface omitting sensitive encrypted OAuth tokens for safe client-facing delivery.
- `AccountDetailsResponse` contract for account inspection endpoints.

### Changed

- Consolidated `SendEmailRequestBody` into an alias of `ComposeEmailRequestBody`.
- Enhanced `ComposeEmailRequestBody` and `DraftAttributes` to strictly type `cc`, `bcc`, and `inReplyTo`.

### Fixed

- Removed duplicate `EmailAttachment` declaration in `emails.interfaces.ts` (BUG-01).
- Fixed draft forward payload contract alignment (BUG-09).

## [1.4.0] - 2026-08-30

### Added

- Added `analytics` module with `ANALYTICS_TIMEFRAME` (including `today` and `all_time`) and `METRIC_TREND_DIRECTION` enums.
- Added `OverviewMetricsAttributes`, `EmailVolumeDataPointAttributes`, `TopSenderDataAttributes`, `ResponseTimeDistributionAttributes`, `ResponseTimeMetricsAttributes`, and `AccountActivitySummaryAttributes` interfaces for dashboard reporting.
- Added `DashboardAnalyticsResponse` and `AnalyticsQueryParams` API request/response contracts for `GET /api/analytics/dashboard`.
- Added `unreadCount` and `sentCount` optional fields to `AccountMetricsAttributes`.
- Added dedicated `@mailsense/types/analytics` package export.

## [1.3.2] - 2026-08-18

### Added

- Added `attachmentIds?: string[]` optional parameter to `ComposeEmailRequestBody` for dispatching composed emails with staged Cloudflare R2 attachments.

## [1.3.1] - 2026-08-10

### Changed

- Updated Gmail message-part contracts to model optional and nested MIME parts, including attachment IDs in part bodies.
- Updated Outlook message and attachment contracts to include message attachments, allow omitted BCC recipients, require attachment IDs, and normalize attachment content IDs.

## [1.3.0] - 2026-08-10

### Added

- Added the `attachments` module with staged attachment, upload, deletion, and send-email request contracts.
- Added Outlook attachment-resource and large-file upload-session response contracts.
- Added the `@mailsense/types/attachments` package export and made attachment contracts available from the root package entry.

## [1.2.0] - 2026-08-04

### Added

- Added `GetThreadResponse` contract and `threadId`, `threadCount` properties to `EmailAttributes` and `EmailListDTO` for email thread grouping (Phase 1).
- Added `EmailAttachment` interface, `attachments` field to `EmailAttributes`, and `attachmentCount` to `EmailListDTO` for stream attachment handling (Phase 2).
- Added `MoveEmailsRequestBody` and `MoveEmailsResponse` contracts for folder/label relocation operations (Phase 3).
- Added `EMAIL_STATUS` enum and dedicated `drafts` module containing `DraftAttributes`, `SaveDraftRequestBody`, `SendDraftResponse`, and `DraftListDTO` contracts (Phase 4).

### Changed

- Updated `ComposeEmailRequestBody` to support optional `cc`, `bcc`, and `inReplyTo` parameters.

## [1.1.4] - 2026-07-31

### Added

- Added user account-sync settings contracts for global synchronization controls, shared intervals, and per-account customization.
- Added `ACCOUNT_SYNC_MODE` to distinguish a single sync policy from custom per-account settings.

### Changed

- Simplified folder attributes by relying on `BaseEntity` for creation and update timestamps.

## [1.1.3] - 2026-07-27

### Added

- Added `BaseEntity` for shared database entity metadata and `CreateEntityInput<T>` for creation payloads that omit generated fields.

### Changed

- Updated account, account-metrics, sync-job, email, email-list, and folder contracts to inherit shared entity metadata.
- Updated the email-created event payload to carry a partial typed email object.

## [1.1.2] - 2026-07-27

### Changed

- Typed account profile details as the shared Gmail-or-Outlook provider profile union.
- Tightened provider sync results and email-created event payloads to use email identifier strings instead of unstructured objects.

### Removed

- Removed the unused `UpdatePasswordResponseObject` user contract.

## [1.1.0] - 2026-07-26

### Added

- Shared account contracts for Gmail and Outlook connections, account metrics, OAuth callbacks, sync-job lifecycle, provider metadata, and default synchronization settings.
- Shared email entity, list, search, filtering, compose, contact-suggestion, and filter-response contracts.
- Shared folder entity, query, creation, kind, and system-role contracts.
- Gmail and Outlook OAuth, profile, message, label, folder, history, and contact API contracts, plus provider-neutral sync, authentication, profile, and send-result types.
- Shared user profile, account-status, password-update, and profile-settings contracts.
- Shared background-sync worker result contracts and typed system-event names and payloads.
- Dedicated public subpath exports for `accounts`, `emails`, `folders`, `user`, `providers`, `events`, and `workers`; all are also available from the root package export.

### Changed

- Expanded the root `@mailsense/types` entry point to re-export every domain contract module.

### Removed

- Removed the unused `PaginationQueryParams`, `EntityId`, and `Nullable<T>` aliases from the common contract surface.

## [1.0.0] - 2026-07-26

### Added

- Initial public release of `@mailsense/types`, the shared TypeScript contract package for MailSense services.
- Common pagination constants and request types, including default and maximum page sizes.
- Shared API response, pagination, success, and update response interfaces.
- Shared email and folder filter contracts, including filter option metadata for UI consumers.
- `DATE_RANGE` and `FILTER_OPTION_TYPE` enums for consistent filtering behavior across MailSense applications.
- ESM, CommonJS, and TypeScript declaration build outputs, with public `@mailsense/types` and `@mailsense/types/common` entry points.

[Unreleased]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.8.0...HEAD
[1.8.0]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.7.1...v1.8.0
[1.7.1]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.7.0...v1.7.1
[1.7.0]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.6.1...v1.7.0
[1.6.1]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.4.1...v1.5.0
[1.4.1]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.3.2...v1.4.0
[1.3.2]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.3.1...v1.3.2
[1.3.1]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.1.4...v1.2.0
[1.1.4]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.1.3...v1.1.4
[1.1.3]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.1.2...v1.1.3
[1.1.2]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.1.1...v1.1.2
[1.1.0]: https://github.com/vishal-jagamani/mailsense-types/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/vishal-jagamani/mailsense-types/releases/tag/v1.0.0
