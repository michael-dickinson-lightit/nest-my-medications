import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { AppConfigType } from '@/config/app.config';
import { ExternalServiceException } from '@common/exceptions/http/external-service.exception';
import {
  DrugSearchResult,
  RxNormApproximateTermResponse,
} from '@common/types/rxnorm/approximate-term.types';

const ENTRIES_TO_REQUEST = 20;
const RESULTS_TO_RETURN = 5;

@Injectable()
export class RxNormService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async searchDrugs(term: string): Promise<DrugSearchResult[]> {
    const { baseUrl, timeoutMs } =
      this.configService.get<AppConfigType>('app')!.rxnorm;

    let response: RxNormApproximateTermResponse;

    try {
      const { data } = await firstValueFrom(
        this.httpService.get<RxNormApproximateTermResponse>(
          `${baseUrl}/approximateTerm.json`,
          {
            params: { term, maxEntries: ENTRIES_TO_REQUEST },
            timeout: timeoutMs,
          },
        ),
      );
      response = data;
    } catch {
      throw new ExternalServiceException('The drug search is not available');
    }

    return this.toResults(response);
  }

  private toResults(response: RxNormApproximateTermResponse) {
    const results = new Map<string, DrugSearchResult>();

    for (const candidate of response.approximateGroup?.candidate ?? []) {
      if (!candidate.name || results.has(candidate.rxcui)) {
        continue;
      }

      results.set(candidate.rxcui, {
        rxcui: candidate.rxcui,
        name: candidate.name,
      });

      if (results.size === RESULTS_TO_RETURN) {
        break;
      }
    }

    return [...results.values()];
  }
}
