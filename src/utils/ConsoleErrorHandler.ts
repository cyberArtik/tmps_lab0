import { IErrorHandler } from "../interfaces/IErrorHandler";

export class ConsoleErrorHandler implements IErrorHandler {
  handleError(error: Error): void {
    console.error(`❌ ERROR: ${error.message}`);
  }
}
