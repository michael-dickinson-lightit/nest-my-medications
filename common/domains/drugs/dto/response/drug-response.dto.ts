import { Expose, plainToInstance } from 'class-transformer';
import { DrugSearchResult } from '@common/types/rxnorm/approximate-term.types';

export class DrugResponseDto {
  constructor(drug: DrugSearchResult) {
    return plainToInstance(DrugResponseDto, drug);
  }

  @Expose()
  rxcui: string;

  @Expose()
  name: string;
}
