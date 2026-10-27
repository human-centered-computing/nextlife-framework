# NextMessage Architecture

## Position in NextLife

NextMessage is the central communication layer of NextLife.

It receives events from other modules and delivers messages through different channels.

## Main Components

### Event Receiver

Receives events from NextLife modules.

### Rule Engine

Determines who should receive the notification.

### Template Engine

Creates message content from templates.

### Provider Adapter Layer

Sends notifications using different providers.

### Delivery Tracker

Tracks delivery status.

### Notification Center

Provides in-app notifications to users.

## Initial Providers

- In-app notification provider
- SMTP email provider
- Mailpit for local testing
- RabbitMQ for async event delivery
- Optional Novu provider

## Design Principle

NextMessage must not depend on a single external tool.

Novu, SMTP, RabbitMQ or any other provider should be replaceable through adapter interfaces.
