import { Injectable } from '@nestjs/common';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { CreateMedicationDto } from '@common/domains/medications/dto/request/create-medication.dto';
import { InvalidActionException } from '@common/exceptions/http/invalid-action.exception';

@Injectable()
export class CreateMedicationAction {
  async execute(userId: number, dto: CreateMedicationDto): Promise<Medication> {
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

    return medication.save();
  }
}
