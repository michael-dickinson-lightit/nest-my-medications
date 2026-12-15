import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { ListMedicationsRequest } from '@api/modules/medications/requests/list-medications.request';

const build = (query: Record<string, string>) =>
  plainToInstance(ListMedicationsRequest, query);

describe('ListMedicationsRequest', () => {
  it('should turn query strings into numbers', async () => {
    const request = build({ page: '2', perPage: '5' });

    expect(await validate(request)).toHaveLength(0);
    expect(request.toDto()).toEqual({ page: 2, perPage: 5 });
  });

  it('should default to page 1 and 10 per page', () => {
    expect(build({}).toDto()).toEqual({ page: 1, perPage: 10 });
  });

  it('should reject a perPage that is not a number', async () => {
    const errors = await validate(build({ perPage: 'abc' }));

    expect(errors[0].property).toBe('perPage');
  });
});
