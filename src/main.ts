import { EmailNotifier } from "./notifiers/EmailNotifier";
import { SMSNotifier } from "./notifiers/SMSNotifier";
import { PushNotifier } from "./notifiers/PushNotifier";
import { SlackNotifier } from "./notifiers/SlackNotifier";
import { NotificationService } from "./services/NotificationService";
import { ConsoleLogger } from "./utils/ConsoleLogger";
import { ConsoleErrorHandler } from "./utils/ConsoleErrorHandler";
import { Notification } from "./core/Notification";
import { NotificationType } from "./core/NotificationType";
import { Priority } from "./core/Priority";
import { MessageFormatter } from "./utils/MessageFormatter";

const notifiers = [
  new EmailNotifier(),
  new SMSNotifier(),
  new PushNotifier(),
  new SlackNotifier(),
];

const logger = new ConsoleLogger();
const errorHandler = new ConsoleErrorHandler();
const service = new NotificationService(notifiers, logger, errorHandler);
const formatter = new MessageFormatter();

const messages = [
  new Notification("Marcus", formatter.format("System", "Trading bot update."), NotificationType.TRANSACTION, Priority.HIGH),
  new Notification("Tyoma", formatter.format("System", "Server temperature high!"), NotificationType.SYSTEM_ALERT, Priority.HIGH),
  new Notification("Lerussy", formatter.format("Bot", "You received new message ❤️"), NotificationType.USER_MESSAGE, Priority.LOW)
];

messages.forEach(n => service.enqueue(n));
service.processQueue();
