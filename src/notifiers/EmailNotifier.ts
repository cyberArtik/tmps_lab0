import { INotifier } from "../interfaces/INotifier";
import { Notification } from "../core/Notification";
import { NotificationType } from "../core/NotificationType";

export class EmailNotifier implements INotifier {
  supportsType(type: string): boolean {
    return true; // supports all
  }

  async send(notification: Notification): Promise<void> {
    console.log(`📧 [EMAIL] ${notification.recipient}: "${notification.message}"`);
  }
}
