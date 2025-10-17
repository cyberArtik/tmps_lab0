import { INotifier } from "../interfaces/INotifier";
import { Notification } from "../core/Notification";

export class SMSNotifier implements INotifier {
  supportsType(type: string): boolean {
    return true;
  }

  async send(notification: Notification): Promise<void> {
    console.log(`📲 [SMS] ${notification.recipient}: "${notification.message}"`);
  }
}
