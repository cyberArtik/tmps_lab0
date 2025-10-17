import { INotifier } from "../interfaces/INotifier";
import { Notification } from "../core/Notification";
import { NotificationType } from "../core/NotificationType";

export class PushNotifier implements INotifier {
  supportsType(type: string): boolean {
    return type !== NotificationType.TRANSACTION;
  }

  async send(notification: Notification): Promise<void> {
    console.log(`🚀 [PUSH] ${notification.recipient}: "${notification.message}"`);
  }
}
