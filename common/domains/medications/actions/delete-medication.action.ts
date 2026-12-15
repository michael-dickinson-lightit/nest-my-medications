import { Injectable } from '@nestjs/common';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { EnsureMedicationOwnerAction } from './ensure-medication-owner.action';

@Injectable()
export class DeleteMedicationAction {
  constructor(
    private readonly ensureMedicationOwnerAction: EnsureMedicationOwnerAction,
  ) {}

  async execute(userId: number, medication: Medication): Promise<void> {
    this.ensureMedicationOwnerAction.execute(userId, medication);

    await medication.softRemove();
  }
}
