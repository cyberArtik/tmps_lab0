import { INotifier } from "../interfaces/INotifier";
import { Notification } from "../core/Notification";

export class SlackNotifier implements INotifier {
  supportsType(type: string): boolean {
    return true;
  }

  async send(notification: Notification): Promise<void> {
    console.log(`💬 [SLACK] ${notification.recipient}: "${notification.message}"`);
  }
}
