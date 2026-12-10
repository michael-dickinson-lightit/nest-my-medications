import { CreateMedicationAction } from '@common/domains/medications/actions/create-medication.action';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { CreateMedicationDto } from '@common/domains/medications/dto/request/create-medication.dto';
import { InvalidActionException } from '@common/exceptions/http/invalid-action.exception';

describe('CreateMedicationAction', () => {
  const action = new CreateMedicationAction();
  const dto = new CreateMedicationDto({
    name: 'Ibuprofen',
    rxcui: '5640',
    dosage: '400 mg',
    frequencyHours: 8,
    startsOn: '2026-12-01',
    endsOn: null,
  });

  const mockExists = (exists: boolean) => {
    const builder = {
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getExists: jest.fn().mockResolvedValue(exists),
    };
    jest
      .spyOn(Medication, 'createQueryBuilder')
      .mockReturnValue(builder as never);
  };

  afterEach(() => jest.restoreAllMocks());

  it('should save the medication for the given user', async () => {
    mockExists(false);
    const saveSpy = jest
      .spyOn(Medication.prototype, 'save')
      .mockImplementation(function (this: Medication) {
        return Promise.resolve(this);
      });

    const result = await action.execute(7, dto);

    expect(saveSpy).toHaveBeenCalled();
    expect(result.user_id).toBe(7);
    expect(result.name).toBe('Ibuprofen');
    expect(result.frequency_hours).toBe(8);
    expect(result.ends_on).toBeNull();
  });

  it('should reject a second active medication with the same name', async () => {
    mockExists(true);
    const saveSpy = jest.spyOn(Medication.prototype, 'save');

    await expect(action.execute(7, dto)).rejects.toBeInstanceOf(
      InvalidActionException,
    );
    expect(saveSpy).not.toHaveBeenCalled();
  });
});
