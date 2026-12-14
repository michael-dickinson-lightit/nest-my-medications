import { Test, TestingModule } from '@nestjs/testing';
import { CreateMedicationController } from '@api/modules/medications/controllers/create-medication.controller';
import { CreateMedicationRequest } from '@api/modules/medications/requests/create-medication.request';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';
import { CreateMedicationAction } from '@common/domains/medications/actions/create-medication.action';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { MedicationResponseDto } from '@common/domains/medications/dto/response/medication-response.dto';
import { User } from '@common/domains/users/domain/user.entity';

describe('CreateMedicationController', () => {
  let controller: CreateMedicationController;
  const execute = jest.fn();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CreateMedicationController],
      providers: [{ provide: CreateMedicationAction, useValue: { execute } }],
    }).compile();

    controller = module.get(CreateMedicationController);
  });

  it('should create the medication for the logged in user and return the response dto', async () => {
    execute.mockResolvedValue(
      Object.assign(new Medication(), {
        id: 1,
        user_id: 7,
        name: 'Ibuprofen',
        rxcui: '5640',
        dosage: '400 mg',
        frequency_hours: 8,
        starts_on: '2026-12-01',
        ends_on: null,
      }),
    );
    const request = Object.assign(new CreateMedicationRequest(), {
      name: 'Ibuprofen',
      rxcui: '5640',
      dosage: '400 mg',
      frequency_hours: 8,
      starts_on: '2026-12-01',
    });
    const req = {
      user: Object.assign(new User(), { id: 7 }),
    } as AuthenticatedRequest;

    const result = await controller.handle(req, request);

    expect(execute).toHaveBeenCalledWith(7, request.toDto());
    expect(result).toBeInstanceOf(MedicationResponseDto);
    expect(result.name).toBe('Ibuprofen');
  });
});
