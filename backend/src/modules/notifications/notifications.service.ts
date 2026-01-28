import { Injectable, InjectQueue } from '@nestjs/common';
import { Queue } from 'bull';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectQueue('notifications') private notificationsQueue: Queue,
  ) {}

  async sendEmail(data: {
    to: string;
    subject: string;
    template: string;
    context: Record<string, any>;
  }): Promise<void> {
    await this.notificationsQueue.add('send-email', data);
  }

  async sendBookingConfirmation(bookingId: string, userId: string): Promise<void> {
    // TODO: Implement booking confirmation email
  }

  async sendCancellationNotification(bookingId: string): Promise<void> {
    // TODO: Implement cancellation notification email
  }
}
