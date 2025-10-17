import { INotifier } from "../interfaces/INotifier";
import { ILogger } from "../interfaces/ILogger";
import { IErrorHandler } from "../interfaces/IErrorHandler";
import { Notification } from "../core/Notification";
import { NotificationQueue } from "./NotificationQueue";
import { RetryPolicy } from "./RetryPolicy";

export class NotificationService {
  constructor(
    private notifiers: INotifier[],
    private logger: ILogger,
    private errorHandler: IErrorHandler,
    private retryPolicy = new RetryPolicy(),
    private queue = new NotificationQueue()
  ) {}

  enqueue(notification: Notification): void {
    this.queue.add(notification);
    this.logger.log(`Notification queued for ${notification.recipient}`);
  }

  async processQueue(): Promise<void> {
    while (!this.queue.isEmpty()) {
      const notification = this.queue.next()!;
      this.logger.log(`Processing notification for ${notification.recipient}`);

      const available = this.notifiers.filter(n => n.supportsType(notification.type));

      for (const notifier of available) {
        try {
          await this.retryPolicy.execute(() => notifier.send(notification));
          this.logger.log(`Sent via ${notifier.constructor.name}`);
        } catch (error) {
          this.errorHandler.handleError(error as Error);
        }
      }
    }
  }
}
