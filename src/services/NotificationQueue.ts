import { Notification } from "../core/Notification";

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
