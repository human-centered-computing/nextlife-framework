# NextMessage

## Purpose

NextMessage is the central messaging, announcement and notification module of the NextLife platform.

## Core Features

- In-app notifications
- User-to-user system messages
- Role-based announcements
- Group-based announcements
- Email notifications
- SMS notification integration
- Push notification integration
- Notification templates
- Delivery status tracking
- Read/unread tracking
- Notification preferences
- Event-driven notifications

## Event Sources

NextMessage can receive events from:

- NextTask
- NextApproval
- NextFlow
- NextForm
- NextDocs
- NextVote
- NextID
- NextRole
- NextAI

## Example Events

| Event | Source Module | Target |
|---|---|---|
| TASK_ASSIGNED | NextTask | Assigned user |
| APPROVAL_REQUESTED | NextApproval | Approver |
| FORM_SUBMITTED | NextForm | Form owner |
| DOCUMENT_SHARED | NextDocs | Shared user/group |
| VOTE_STARTED | NextVote | Eligible voters |
| PASSWORD_RESET_REQUESTED | NextID | User |
| ROLE_CHANGED | NextRole | User/Admin |

## Suggested Architecture

NextMessage should be designed as a provider-independent service.

Main layers:

1. Event Receiver
2. Notification Rule Engine
3. Template Engine
4. Provider Adapter Layer
5. Delivery Tracker
6. User Preference Manager
7. Notification Center API

## Provider Adapter Examples

- InAppProvider
- EmailProvider
- SmsProvider
- PushProvider
- ChatProvider
- NovuProvider
- SmtpProvider

## Recommended Database Tables

- messages
- notifications
- notification_templates
- notification_preferences
- notification_delivery_logs
- announcements
- announcement_targets

## Initial Decision

NextMessage business logic will be developed inside NextLife.

Open-source tools such as Novu can be used as optional notification infrastructure, but NextMessage must not be tightly coupled to a single provider.
