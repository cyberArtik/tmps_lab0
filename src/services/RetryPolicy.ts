export class RetryPolicy {
  constructor(private maxRetries = 3, private delayMs = 500) {}

  async execute(fn: () => Promise<void>): Promise<void> {
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        await fn();
        return;
      } catch (error) {
        if (attempt === this.maxRetries) throw error;
        await new Promise(res => setTimeout(res, this.delayMs));
      }
    }
  }
}
