import { SendMedicationReminderEmailAction } from '@common/domains/notifications/actions/send-medication-reminder-email.action';
import { User } from '@common/domains/users/domain/user.entity';
import { MailService } from '@common/services/mail/mail.service';

describe('SendMedicationReminderEmailAction', () => {
  const send = jest.fn();
  const action = new SendMedicationReminderEmailAction({
    send,
  } as unknown as MailService);

  afterEach(() => {
    jest.restoreAllMocks();
    send.mockReset();
  });

  it('should send one email to the user without medication details', async () => {
    jest
      .spyOn(User, 'findOneBy')
      .mockResolvedValue(
        Object.assign(new User(), { id: 7, email: 'patient@example.com' }),
      );

    await action.execute(7);

    expect(send).toHaveBeenCalledTimes(1);
    const [message] = send.mock.calls[0] as [{ to: string; text: string }];
    expect(message.to).toBe('patient@example.com');
    expect(message.text).toBe(
      'A new medication reminder was set up in your account. Open the app to see it.',
    );
  });

  it('should send nothing when the user no longer exists', async () => {
    jest.spyOn(User, 'findOneBy').mockResolvedValue(null);

    await action.execute(7);

    expect(send).not.toHaveBeenCalled();
  });
});
