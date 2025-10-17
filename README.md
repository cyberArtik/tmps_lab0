# 🧪 Laboratory Work #0  
### Course: TMPS (Principles of Object-Oriented Programming & Design)  
### Student: **Ilico Artemie**  
### Group: **FAF-231**  


### 🪪 Author
**Student:** Ilico Artemie  
**Group:** FAF-231  
**Laboratory Work #0 — TMPS**

---

## 🔍 Topic: Applying SOLID Principles in a TypeScript Project

### ✅ Objective:
Implement a simple but realistic TypeScript application that demonstrates **SOLID principles**:  
**S** — Single Responsibility Principle  
**O** — Open/Closed Principle  
**L** — Liskov Substitution Principle  
**I** — Interface Segregation Principle  
**D** — Dependency Inversion Principle  

---

## 💡 Project Overview

The project simulates a **Notification System** that can send messages to users through different channels — such as Email, SMS, Push, and Slack.  
Each notification includes the **recipient**, **message**, **type** (system alert, transaction, or user message), and **priority level**.  

The system was designed following SOLID design principles to ensure it is:
- **Flexible** for future extensions,
- **Maintainable** through clear responsibility separation,
- **Scalable** without modifying core logic.

---

## 🧱 Project Structure

```
solid-notification/
│
├── src/
│   ├── core/
│   │   ├── Notification.ts
│   │   ├── NotificationType.ts
│   │   └── Priority.ts
│   │
│   ├── interfaces/
│   │   ├── INotifier.ts
│   │   ├── ILogger.ts
│   │   └── IErrorHandler.ts
│   │
│   ├── notifiers/
│   │   ├── EmailNotifier.ts
│   │   ├── SMSNotifier.ts
│   │   ├── PushNotifier.ts
│   │   └── SlackNotifier.ts
│   │
│   ├── services/
│   │   ├── NotificationService.ts
│   │   ├── NotificationQueue.ts
│   │   └── RetryPolicy.ts
│   │
│   ├── utils/
│   │   ├── ConsoleLogger.ts
│   │   ├── ConsoleErrorHandler.ts
│   │   └── MessageFormatter.ts
│   │
│   └── main.ts
│
├── tsconfig.json
└── README.md
```

---

## 🧠 Implementation Details

### 1. **Single Responsibility Principle (SRP)**

Each class has **one job** and **one reason to change**. This makes the code easier to understand, test, and maintain.

**Examples:**
- **Notifiers** (`EmailNotifier`, `SMSNotifier`, `PushNotifier`, `SlackNotifier`) — each responsible for sending notifications through one specific channel only.
- **ConsoleLogger** — responsible only for logging messages to the console.
- **ConsoleErrorHandler** — responsible only for handling and displaying errors.
- **MessageFormatter** — responsible only for formatting messages with timestamps.
- **NotificationQueue** — responsible only for managing the queue of notifications.
- **RetryPolicy** — responsible only for retry logic when sending fails.
- **NotificationService** — responsible for orchestrating the notification process (managing queue and coordinating notifiers).

> ✅ Example from EmailNotifier.ts:
```ts
export class EmailNotifier implements INotifier {
  supportsType(type: string): boolean {
    return true; // supports all notification types
  }

  async send(notification: Notification): Promise<void> {
    console.log(`📧 [EMAIL] ${notification.recipient}: "${notification.message}"`);
  }
}
```

Each notifier class has one clear responsibility: sending notifications via its specific channel. If we need to change how emails are sent, we only modify `EmailNotifier`, nothing else.

---

### 2. **Open/Closed Principle (OCP)**

The system is **open for extension** (new notification channels can be added) but **closed for modification** (existing logic remains untouched).

Adding a new channel like `DiscordNotifier` or `TelegramNotifier` requires **only creating a new class** implementing `INotifier` interface. We don't need to modify `NotificationService` or any existing notifiers.

> ✅ Example - Adding a new notifier:
```ts
export class DiscordNotifier implements INotifier {
  supportsType(type: string): boolean {
    return type === NotificationType.SYSTEM_ALERT;
  }

  async send(notification: Notification): Promise<void> {
    console.log(`💬 [DISCORD] ${notification.recipient}: "${notification.message}"`);
  }
}
```

Then in `main.ts`, we just add it to the notifiers array:
```ts
const notifiers = [
  new EmailNotifier(),
  new SMSNotifier(),
  new PushNotifier(),
  new SlackNotifier(),
  new DiscordNotifier() // New notifier added without changing existing code
];
```

The `NotificationService` doesn't need any changes because it works with the `INotifier` interface, not concrete implementations.

---

### 3. **Liskov Substitution Principle (LSP)**

All notifier implementations can be substituted for one another without breaking the system. Every notifier implements the `INotifier` interface and can be used interchangeably in the `NotificationService`.

The `NotificationService` doesn't care which specific notifier it's working with — it only knows that each notifier can `send()` notifications and check if it `supportsType()` for a given notification type.

> ✅ Example from NotificationService.ts:
```ts
const available = this.notifiers.filter(n => n.supportsType(notification.type));

for (const notifier of available) {
  try {
    await this.retryPolicy.execute(() => notifier.send(notification));
    this.logger.log(`Sent via ${notifier.constructor.name}`);
  } catch (error) {
    this.errorHandler.handleError(error as Error);
  }
}
```

Any notifier that implements `INotifier` will work correctly in this loop. We can replace `EmailNotifier` with `SMSNotifier` and the code will still work as expected.

---

### 4. **Interface Segregation Principle (ISP)**

The interfaces in the project are small and focused. Clients only depend on the methods they actually use.

**Examples:**
- `INotifier` interface has only two methods: `send()` and `supportsType()`. Each notifier only needs to implement these two methods.
- `ILogger` interface has only one method: `log()`. Logger implementations only need to handle logging.
- `IErrorHandler` interface has only one method: `handleError()`. Error handlers only need to handle errors.

> ✅ Example:
```ts
// INotifier.ts
export interface INotifier {
  send(notification: Notification): Promise<void>;
  supportsType(type: string): boolean;
}

// ILogger.ts
export interface ILogger {
  log(message: string): void;
}

// IErrorHandler.ts
export interface IErrorHandler {
  handleError(error: Error): void;
}
```

This is better than having one large interface like `INotificationSystem` with many methods. Each interface is focused and specific to one concern.

---

### 5. **Dependency Inversion Principle (DIP)**

High-level modules (like `NotificationService`) depend on abstractions (interfaces), not on concrete implementations.

The `NotificationService` depends on:
- `INotifier[]` (not on specific notifier classes)
- `ILogger` (not on `ConsoleLogger`)
- `IErrorHandler` (not on `ConsoleErrorHandler`)

This means we can easily swap implementations without changing the service code.

> ✅ Example from NotificationService.ts:
```ts
export class NotificationService {
  constructor(
    private notifiers: INotifier[],      // Depends on abstraction
    private logger: ILogger,             // Depends on abstraction
    private errorHandler: IErrorHandler, // Depends on abstraction
    private retryPolicy = new RetryPolicy(),
    private queue = new NotificationQueue()
  ) {}
  
  // ... rest of the code
}
```

In `main.ts`, we inject the concrete implementations:
```ts
const logger = new ConsoleLogger();
const errorHandler = new ConsoleErrorHandler();
const service = new NotificationService(notifiers, logger, errorHandler);
```

If we want to use a different logger (like `FileLogger` or `DatabaseLogger`), we just create a new class implementing `ILogger` and pass it to the service. No changes to `NotificationService` are needed.

---

## 🔧 Additional Design Features

### Notification Queue
The `NotificationQueue` class manages notifications in a queue structure (FIFO). This allows the system to process notifications in order and handle bulk notifications efficiently.

```ts
export class NotificationQueue {
  private queue: Notification[] = [];

  add(notification: Notification): void {
    this.queue.push(notification);
  }

  next(): Notification | undefined {
    return this.queue.shift();
  }

  isEmpty(): boolean {
    return this.queue.length === 0;
  }
}
```

### Retry Policy
The `RetryPolicy` class handles retry logic when sending notifications fails. It attempts to send up to 3 times with a delay between attempts.

```ts
export class RetryPolicy {
  constructor(private maxRetries = 3, private delayMs = 500) {}

  async execute(fn: () => Promise<void>): Promise<void> {
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        await fn();
        return;
      } catch (error) {
        if (attempt === this.maxRetries) throw error;
        await new Promise(res => setTimeout(res, this.delayMs));
      }
    }
  }
}
```

### Message Formatter
The `MessageFormatter` utility class formats messages with timestamps and user information.

```ts
export class MessageFormatter {
  format(user: string, content: string): string {
    const timestamp = new Date().toLocaleTimeString();
    return `[${timestamp}] ${user.toUpperCase()}: ${content}`;
  }
}
```

---

## ⚙️ Running the Project

### 1. Install dependencies:
```bash
npm install
```

### 2. Run using ts-node:
```bash
npx ts-node src/main.ts
```

### ✅ Example Output:
```
🧾 LOG: Notification queued for Marcus
🧾 LOG: Notification queued for Tyoma
🧾 LOG: Notification queued for Lerussy
🧾 LOG: Processing notification for Marcus
📧 [EMAIL] Marcus: "[19:10:32] SYSTEM: Trading bot update."
🧾 LOG: Sent via EmailNotifier
📲 [SMS] Marcus: "[19:10:32] SYSTEM: Trading bot update."
🧾 LOG: Sent via SMSNotifier
💬 [SLACK] Marcus: "[19:10:32] SYSTEM: Trading bot update."
🧾 LOG: Sent via SlackNotifier
🧾 LOG: Processing notification for Tyoma
📧 [EMAIL] Tyoma: "[19:10:32] SYSTEM: Server temperature high!"
🧾 LOG: Sent via EmailNotifier
📲 [SMS] Tyoma: "[19:10:32] SYSTEM: Server temperature high!"
🧾 LOG: Sent via SMSNotifier
🚀 [PUSH] Tyoma: "[19:10:32] SYSTEM: Server temperature high!"
🧾 LOG: Sent via PushNotifier
💬 [SLACK] Tyoma: "[19:10:32] SYSTEM: Server temperature high!"
🧾 LOG: Sent via SlackNotifier
```

---

## 📊 SOLID Principles Summary

| SOLID Principle | Implemented | Description | Example in Project |
|-----------------|-------------|-------------|-------------------|
| **S** — Single Responsibility | ✅ | Each class has one clear purpose and one reason to change | `EmailNotifier` only sends emails, `ConsoleLogger` only logs, `MessageFormatter` only formats messages |
| **O** — Open/Closed | ✅ | New channels can be added without changing existing code | Adding `DiscordNotifier` doesn't require modifying `NotificationService` |
| **L** — Liskov Substitution | ✅ | All notifiers can be substituted for each other | `NotificationService` works with any `INotifier` implementation |
| **I** — Interface Segregation | ✅ | Small, focused interfaces that clients actually need | `INotifier`, `ILogger`, `IErrorHandler` are all minimal and specific |
| **D** — Dependency Inversion | ✅ | High-level modules depend on abstractions, not implementations | `NotificationService` depends on `INotifier`, `ILogger`, `IErrorHandler` interfaces |

---

## 🧩 Conclusion

This laboratory work demonstrates a **scalable notification system** structured according to all five **SOLID principles**.  

The design ensures:
- **Maintainability** — each class has a single, clear responsibility
- **Extensibility** — new features can be added without modifying existing code
- **Flexibility** — dependencies are injected through interfaces, making components easily replaceable
- **Testability** — small, focused classes and interfaces make unit testing straightforward

The use of TypeScript with interfaces and strong typing further enforces design discipline and catches errors at compile time rather than runtime. The system can easily grow by adding new notifiers, loggers, error handlers, or retry strategies without breaking existing functionality.

> 💬 **Result:** Successfully implemented all five SOLID principles (**S**, **O**, **L**, **I**, **D**) in a real-world notification system example.

