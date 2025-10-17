import { Notification } from "../core/Notification";

export interface INotifier {
  send(notification: Notification): Promise<void>;
  supportsType(type: string): boolean; // ISP: not all notifiers support all types
}
