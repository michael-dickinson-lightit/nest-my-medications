import { Injectable } from '@nestjs/common';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { ModelNotFoundException } from '@common/exceptions/http/model-not-found.exception';

@Injectable()
export class EnsureMedicationOwnerAction {
  execute(userId: number, medication: Medication): void {
    if (medication.user_id !== userId) {
      throw new ModelNotFoundException('Medication not found');
    }
  }
}
