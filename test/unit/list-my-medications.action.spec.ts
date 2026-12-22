import { ListMyMedicationsAction } from '@common/domains/medications/actions/list-my-medications.action';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { ListMedicationsDto } from '@common/domains/medications/dto/request/list-medications.dto';

describe('ListMyMedicationsAction', () => {
  const action = new ListMyMedicationsAction();

  afterEach(() => jest.restoreAllMocks());

  it("should return one page of the user's medications with its meta", async () => {
    const findAndCount = jest
      .spyOn(Medication, 'findAndCount')
      .mockResolvedValue([[new Medication()], 12]);

    const result = await action.execute(
      7,
      new ListMedicationsDto({ page: 3, perPage: 5 }),
    );

    expect(findAndCount).toHaveBeenCalledWith(
      expect.objectContaining({ where: { user_id: 7 }, skip: 10, take: 5 }),
    );
    expect(result.meta).toEqual({ lastPage: 3, perPage: 5, total: 12 });
  });

  it('should report one last page when the user has no medications', async () => {
    jest.spyOn(Medication, 'findAndCount').mockResolvedValue([[], 0]);

    const result = await action.execute(
      7,
      new ListMedicationsDto({ page: 1, perPage: 10 }),
    );

    expect(result.meta).toEqual({ lastPage: 1, perPage: 10, total: 0 });
  });
});
