import { Injectable, Logger } from '@nestjs/common';
import { User } from '@common/domains/users/domain/user.entity';
import { MailService } from '@common/services/mail/mail.service';

@Injectable()
export class SendMedicationReminderEmailAction {
  private readonly logger = new Logger(SendMedicationReminderEmailAction.name);

  constructor(private readonly mailService: MailService) {}

  async execute(userId: number): Promise<void> {
    const user = await User.findOneBy({ id: userId });

    if (!user) {
      this.logger.warn(`User ${userId} not found, reminder email skipped`);
      return;
    }

    await this.mailService.send({
      to: user.email,
      subject: 'Your medication reminders were updated',
      text: 'A new medication reminder was set up in your account. Open the app to see it.',
    });
  }
}
