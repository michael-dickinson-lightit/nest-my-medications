import { CreateMedicationAction } from '@common/domains/medications/actions/create-medication.action';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { CreateMedicationDto } from '@common/domains/medications/dto/request/create-medication.dto';
import { InvalidActionException } from '@common/exceptions/http/invalid-action.exception';
import { JobDispatcher } from '@/apps/queue-worker/queue/dispatcher/job-dispatcher.service';
import { MedicationReminderJob } from '@common/jobs/medication-reminder.job';

describe('CreateMedicationAction', () => {
  const dispatch = jest.fn();
  const reminderJob = {} as MedicationReminderJob;
  const action = new CreateMedicationAction(
    { dispatch } as unknown as JobDispatcher,
    reminderJob,
  );
  const dto = new CreateMedicationDto({
    name: 'Ibuprofen',
    rxcui: '5640',
    dosage: '400 mg',
    frequencyHours: 8,
    startsOn: '2026-12-01',
    endsOn: null,
  });

  const mockExists = (exists: boolean) => {
    const builder = {
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getExists: jest.fn().mockResolvedValue(exists),
    };
    jest
      .spyOn(Medication, 'createQueryBuilder')
      .mockReturnValue(builder as never);
    return builder;
  };

  const mockSave = () =>
    jest.spyOn(Medication.prototype, 'save').mockImplementation(function (
      this: Medication,
    ) {
      this.id = 42;
      return Promise.resolve(this);
    });

  afterEach(() => {
    jest.restoreAllMocks();
    dispatch.mockReset();
  });

  it('should save the medication for the given user', async () => {
    mockExists(false);
    const saveSpy = mockSave();

    const result = await action.execute(7, dto);

    expect(saveSpy).toHaveBeenCalled();
    expect(result.user_id).toBe(7);
    expect(result.name).toBe('Ibuprofen');
    expect(result.frequency_hours).toBe(8);
    expect(result.ends_on).toBeNull();
  });

  it('should reject a second active medication with the same name', async () => {
    mockExists(true);
    const saveSpy = jest.spyOn(Medication.prototype, 'save');

    await expect(action.execute(7, dto)).rejects.toBeInstanceOf(
      InvalidActionException,
    );
    expect(saveSpy).not.toHaveBeenCalled();
  });

  it('should allow the same name when the previous one has ended', async () => {
    const builder = mockExists(false);
    const saveSpy = mockSave();

    await action.execute(7, dto);

    expect(builder.andWhere).toHaveBeenCalledWith(
      '(medication.ends_on IS NULL OR medication.ends_on >= CURRENT_DATE)',
    );
    expect(saveSpy).toHaveBeenCalled();
  });

  it('should dispatch the reminder job with only ids', async () => {
    mockExists(false);
    mockSave();

    await action.execute(7, dto);

    expect(dispatch).toHaveBeenCalledWith(reminderJob, {
      medicationId: 42,
      userId: 7,
    });
  });

  it('should not dispatch the reminder when sendReminder is false', async () => {
    mockExists(false);
    mockSave();

    await action.execute(7, dto, { sendReminder: false });

    expect(dispatch).not.toHaveBeenCalled();
  });
});
