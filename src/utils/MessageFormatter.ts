export class MessageFormatter {
  format(user: string, content: string): string {
    const timestamp = new Date().toLocaleTimeString();
    return `[${timestamp}] ${user.toUpperCase()}: ${content}`;
  }
}
