import { Module } from '@nestjs/common';
import { MedicationsModule as MedicationsDomainModule } from '@common/domains/medications/medications.module';
import { CreateMedicationController } from './controllers/create-medication.controller';
import { DeleteMedicationController } from './controllers/delete-medication.controller';
import { GetMedicationController } from './controllers/get-medication.controller';
import { ListMyMedicationsController } from './controllers/list-my-medications.controller';

@Module({
  imports: [MedicationsDomainModule],
  controllers: [
    CreateMedicationController,
    GetMedicationController,
    DeleteMedicationController,
    ListMyMedicationsController,
  ],
})
export class MedicationsModule {}
