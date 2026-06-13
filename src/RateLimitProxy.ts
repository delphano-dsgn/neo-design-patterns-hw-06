import { IMessageService } from './IMessageService';

export class RateLimitProxy implements IMessageService {
  private lastSentTime: number = 0;

  constructor(
    private wrappee: IMessageService,
    private intervalMs: number
  ) {}

  public send(message: string): void {
    const now = Date.now();

    if (now - this.lastSentTime < this.intervalMs) {
      console.log("[RateLimit] skipped");
    } else {
      this.lastSentTime = now;
      this.wrappee.send(message);
    }
  }
}

export function createRateLimitProxy(wrappee: IMessageService, intervalMs: number): IMessageService {
  return new RateLimitProxy(wrappee, intervalMs);
}