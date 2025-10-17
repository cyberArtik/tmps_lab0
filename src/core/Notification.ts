import { NotificationType } from "./NotificationType";
import { Priority } from "./Priority";

export class Notification {
  constructor(
    public readonly recipient: string,
    public readonly message: string,
    public readonly type: NotificationType,
    public readonly priority: Priority = Priority.MEDIUM
  ) {}
}
