import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateMedicationRequest } from '@api/modules/medications/requests/create-medication.request';

const errorsFor = async (body: Record<string, unknown>) => {
  const request = plainToInstance(CreateMedicationRequest, {
    name: 'Ibuprofen',
    dosage: '400 mg',
    frequency_hours: 8,
    starts_on: '2026-12-01',
    ...body,
  });
  const errors = await validate(request);

  return errors.map((error) => error.property);
};

describe('CreateMedicationRequest', () => {
  it('should accept a valid medication', async () => {
    expect(await errorsFor({ ends_on: '2026-12-31' })).toEqual([]);
  });

  it('should reject ends_on before starts_on', async () => {
    expect(await errorsFor({ ends_on: '2026-11-30' })).toEqual(['ends_on']);
  });

  it('should reject frequency_hours outside 1 to 24', async () => {
    expect(await errorsFor({ frequency_hours: 25 })).toEqual([
      'frequency_hours',
    ]);
  });

  it('should reject a one letter name', async () => {
    expect(await errorsFor({ name: 'A' })).toEqual(['name']);
  });
});
