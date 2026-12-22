import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { of, throwError } from 'rxjs';
import { RxNormService } from '@common/services/rxnorm/rxnorm.service';
import { ExternalServiceException } from '@common/exceptions/http/external-service.exception';
import { RxNormCandidate } from '@common/types/rxnorm/approximate-term.types';

const candidate = (rxcui: string, name?: string): RxNormCandidate => ({
  rxcui,
  rxaui: '1',
  score: '10',
  rank: '1',
  name,
  source: 'RXNORM',
});

describe('RxNormService', () => {
  const get = jest.fn();
  const configService = {
    get: () => ({
      rxnorm: { baseUrl: 'https://rxnav.test/REST', timeoutMs: 5000 },
    }),
  } as unknown as ConfigService;
  const service = new RxNormService(
    { get } as unknown as HttpService,
    configService,
  );

  afterEach(() => get.mockReset());

  it('should send only the search term, with a timeout', async () => {
    get.mockReturnValue(
      of({ data: { approximateGroup: { inputTerm: null, candidate: [] } } }),
    );

    await service.searchDrugs('ibuprofen');

    expect(get).toHaveBeenCalledWith(
      'https://rxnav.test/REST/approximateTerm.json',
      { params: { term: 'ibuprofen', maxEntries: 20 }, timeout: 5000 },
    );
  });

  it('should drop duplicates and entries without a name, keeping 5', async () => {
    get.mockReturnValue(
      of({
        data: {
          approximateGroup: {
            inputTerm: null,
            candidate: [
              candidate('1'),
              candidate('1', 'Drug One'),
              candidate('1', 'drug one'),
              candidate('2', 'Drug Two'),
              candidate('3', 'Drug Three'),
              candidate('4', 'Drug Four'),
              candidate('5', 'Drug Five'),
              candidate('6', 'Drug Six'),
            ],
          },
        },
      }),
    );

    const results = await service.searchDrugs('drug');

    expect(results).toEqual([
      { rxcui: '1', name: 'Drug One' },
      { rxcui: '2', name: 'Drug Two' },
      { rxcui: '3', name: 'Drug Three' },
      { rxcui: '4', name: 'Drug Four' },
      { rxcui: '5', name: 'Drug Five' },
    ]);
  });

  it('should return an empty list when RxNorm finds nothing', async () => {
    get.mockReturnValue(
      of({ data: { approximateGroup: { inputTerm: null } } }),
    );

    expect(await service.searchDrugs('zzzz')).toEqual([]);
  });

  it('should turn a provider failure into a 502 without the original error', async () => {
    get.mockReturnValue(
      throwError(() => new Error('timeout of 5000ms exceeded at rxnav.test')),
    );

    const error = (await service
      .searchDrugs('ibuprofen')
      .catch((e: unknown) => e)) as ExternalServiceException;

    expect(error).toBeInstanceOf(ExternalServiceException);
    expect(error.getStatus()).toBe(502);
    expect(JSON.stringify(error.getResponse())).not.toContain('rxnav');
  });
});
