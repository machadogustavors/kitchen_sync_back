export enum NotificationChannel {
  PUSH = 'PUSH',
  EMAIL = 'EMAIL',
  SMS = 'SMS',
  WEBHOOK = 'WEBHOOK',
}

export enum NotificationStatus {
  PENDING = 'PENDING',
  SENT = 'SENT',
  FAILED = 'FAILED',
}

export class Notification {
  constructor(
    public readonly id: string,
    public readonly restaurantId: string,
    public readonly customerId: string | null,
    public readonly channel: NotificationChannel,
    public readonly template: string,
    public readonly payload: Record<string, unknown>,
    public status: NotificationStatus = NotificationStatus.PENDING,
    public readonly createdAt: Date = new Date(),
    public sentAt?: Date,
    public failureReason?: string,
  ) {}

  markSent(): void {
    this.status = NotificationStatus.SENT;
    this.sentAt = new Date();
  }

  markFailed(reason: string): void {
    this.status = NotificationStatus.FAILED;
    this.failureReason = reason;
  }
}
