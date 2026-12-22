import { Injectable } from '@nestjs/common';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { CreateMedicationDto } from '@common/domains/medications/dto/request/create-medication.dto';
import { InvalidActionException } from '@common/exceptions/http/invalid-action.exception';
import { JobDispatcher } from '@/apps/queue-worker/queue/dispatcher/job-dispatcher.service';
import { MedicationReminderJob } from '@common/jobs/medication-reminder.job';

interface CreateMedicationOptions {
  sendReminder?: boolean;
}

@Injectable()
export class CreateMedicationAction {
  constructor(
    private readonly dispatcher: JobDispatcher,
    private readonly medicationReminderJob: MedicationReminderJob,
  ) {}

  async execute(
    userId: number,
    dto: CreateMedicationDto,
    { sendReminder = true }: CreateMedicationOptions = {},
  ): Promise<Medication> {
    const hasActiveWithSameName = await Medication.createQueryBuilder(
      'medication',
    )
      .where('medication.user_id = :userId', { userId })
      .andWhere('LOWER(medication.name) = LOWER(:name)', { name: dto.name })
      .andWhere(
        '(medication.ends_on IS NULL OR medication.ends_on >= CURRENT_DATE)',
      )
      .getExists();

    if (hasActiveWithSameName) {
      throw new InvalidActionException(
        'You already have an active medication with this name',
      );
    }

    const medication = new Medication();
    medication.user_id = userId;
    medication.name = dto.name;
    medication.rxcui = dto.rxcui;
    medication.dosage = dto.dosage;
    medication.frequency_hours = dto.frequencyHours;
    medication.starts_on = dto.startsOn;
    medication.ends_on = dto.endsOn;

    await medication.save();

    if (sendReminder) {
      this.dispatcher.dispatch(this.medicationReminderJob, {
        medicationId: medication.id,
        userId,
      });
    }

    return medication;
  }
}
