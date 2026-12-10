import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { CreateMedicationAction } from './actions/create-medication.action';
import { DeleteMedicationAction } from './actions/delete-medication.action';
import { EnsureMedicationOwnerAction } from './actions/ensure-medication-owner.action';

@Module({
  imports: [TypeOrmModule.forFeature([Medication])],
  providers: [
    CreateMedicationAction,
    DeleteMedicationAction,
    EnsureMedicationOwnerAction,
  ],
  exports: [
    CreateMedicationAction,
    DeleteMedicationAction,
    EnsureMedicationOwnerAction,
  ],
})
export class MedicationsModule {}
