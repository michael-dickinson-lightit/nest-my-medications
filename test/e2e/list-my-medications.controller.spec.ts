import { Test, TestingModule } from '@nestjs/testing';
import { ListMyMedicationsController } from '@api/modules/medications/controllers/list-my-medications.controller';
import { ListMedicationsRequest } from '@api/modules/medications/requests/list-medications.request';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';
import { ListMyMedicationsAction } from '@common/domains/medications/actions/list-my-medications.action';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { MedicationResponseDto } from '@common/domains/medications/dto/response/medication-response.dto';
import { User } from '@common/domains/users/domain/user.entity';

describe('ListMyMedicationsController', () => {
  let controller: ListMyMedicationsController;
  const execute = jest.fn();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ListMyMedicationsController],
      providers: [{ provide: ListMyMedicationsAction, useValue: { execute } }],
    }).compile();

    controller = module.get(ListMyMedicationsController);
  });

  it('should return response dtos with the pagination meta', async () => {
    const meta = { total: 12, perPage: 5, lastPage: 3 };
    execute.mockResolvedValue({
      data: [Object.assign(new Medication(), { id: 1, name: 'Ibuprofen' })],
      meta,
    });
    const request = Object.assign(new ListMedicationsRequest(), {
      page: 2,
      perPage: 5,
    });
    const req = {
      user: Object.assign(new User(), { id: 7 }),
    } as AuthenticatedRequest;

    const result = await controller.handle(req, request);

    expect(execute).toHaveBeenCalledWith(7, request.toDto());
    expect(result.data[0]).toBeInstanceOf(MedicationResponseDto);
    expect(result.meta).toEqual(meta);
  });
});
