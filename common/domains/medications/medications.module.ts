import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JobsModule } from '@common/jobs/jobs.module';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { CreateMedicationAction } from './actions/create-medication.action';
import { DeleteMedicationAction } from './actions/delete-medication.action';
import { EnsureMedicationOwnerAction } from './actions/ensure-medication-owner.action';
import { ListMyMedicationsAction } from './actions/list-my-medications.action';

@Module({
  imports: [TypeOrmModule.forFeature([Medication]), JobsModule],
  providers: [
    CreateMedicationAction,
    DeleteMedicationAction,
    EnsureMedicationOwnerAction,
    ListMyMedicationsAction,
  ],
  exports: [
    CreateMedicationAction,
    DeleteMedicationAction,
    EnsureMedicationOwnerAction,
    ListMyMedicationsAction,
  ],
})
export class MedicationsModule {}
