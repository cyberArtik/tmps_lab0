# 🧪 Laboratory Work #0  
### Course: TMPS (Principles of Object-Oriented Programming & Design)  
### Student: **Ilico Artemie**  
### Group: **FAF-231**  

---

## 🔍 Topic: Applying 3 SOLID Principles in a TypeScript Project

### ✅ Objective:
Implement a simple but realistic TypeScript application that demonstrates at least **three SOLID principles**:  
**S** — Single Responsibility  
**O** — Open/Closed  
**D** — Dependency Inversion  

---

## 💡 Project Overview

The project simulates a **Notification System** that can send messages to users through different channels — such as Email, SMS, Push, and Slack.  
Each notification includes the **recipient**, **message**, and **type** (for example: system alert, transaction, or user message).  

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
│   │   └── Logger.ts
│   │
│   ├── interfaces/
│   │   └── INotifier.ts
│   │
│   ├── notifiers/
│   │   ├── EmailNotifier.ts
│   │   ├── SMSNotifier.ts
│   │   ├── PushNotifier.ts
│   │   └── SlackNotifier.ts
│   │
│   ├── services/
│   │   └── NotificationService.ts
│   │
│   └── main.ts
│
├── tsconfig.json
└── README.md
```

---

## 🧠 Implementation Details

### 1. **Single Responsibility Principle (SRP)**

Each class has **one job** and **one reason to change**:
- `EmailNotifier`, `SMSNotifier`, `PushNotifier`, `SlackNotifier` — each responsible for one channel.
- `Logger` — responsible only for logging events.
- `NotificationService` — manages the process of sending notifications and selecting notifiers.

> ✅ Example:
```ts
export class EmailNotifier implements INotifier {
  supportsType(type: string): boolean {
    return true;
  }
  async send(notification: Notification): Promise<void> {
    console.log(`📧 [EMAIL] ${notification.recipient}: "${notification.message}"`);
  }
}
```

---

### 2. **Open/Closed Principle (OCP)**

The system is **open for extension** (new notification channels can be added)  
but **closed for modification** (existing logic remains untouched).

Adding a new channel like `DiscordNotifier` requires **only creating a new class** implementing `INotifier` — no need to modify existing classes.

> ✅ Example:
```ts
export class DiscordNotifier implements INotifier {
  supportsType(type: string): boolean {
    return type === NotificationType.ALERT;
  }
  async send(notification: Notification): Promise<void> {
    console.log(`💬 [DISCORD] ${notification.recipient}: "${notification.message}"`);
  }
}
```

---

### 3. **Dependency Inversion Principle (DIP)**

The `NotificationService` depends **on the abstraction** `INotifier`,  
not on concrete implementations like `EmailNotifier` or `SMSNotifier`.

This allows adding or removing notification types without breaking the system.

> ✅ Example:
```ts
export class NotificationService {
  constructor(private notifiers: INotifier[], private logger: Logger) {}

  async process(notification: Notification) {
    for (const notifier of this.notifiers) {
      if (notifier.supportsType(notification.type)) {
        await notifier.send(notification);
        this.logger.log(`Sent via ${notifier.constructor.name}`);
      }
    }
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
📧 [EMAIL] Marcus: "[19:10:32] SYSTEM: Trading bot update."
📲 [SMS] Marcus: "[19:10:32] SYSTEM: Trading bot update."
💬 [SLACK] Marcus: "[19:10:32] SYSTEM: Trading bot update."
🚀 [PUSH] Tyoma: "[19:10:32] SYSTEM: Server temperature high!"
🧾 LOG: Sent via PushNotifier
```

---

## 📊 Result Summary

| SOLID Principle | Implemented | Description |
|-----------------|--------------|-------------|
| **S** — Single Responsibility | ✅ | Each class has one clear purpose |
| **O** — Open/Closed | ✅ | New channels can be added without changing core logic |
| **L** — Liskov Substitution | ⚙️ | All notifiers behave through same interface |
| **I** — Interface Segregation | ⚙️ | Simple, minimal interface used |
| **D** — Dependency Inversion | ✅ | Service depends on abstraction, not implementation |

---

## 🧩 Conclusion

This laboratory work demonstrates a **scalable notification system** structured according to the **SOLID principles**.  
The design ensures maintainability, extensibility, and clean separation of concerns.  
The use of TypeScript with interfaces and strong typing further enforces design discipline and readability.

> 💬 **Result:** Successfully implemented **S**, **O**, and **D** principles in a real-world example.

---

### 🪪 Author
**Student:** Ilico Artemie  
**Group:** FAF-231  
**Laboratory Work #0 — TMPS**
