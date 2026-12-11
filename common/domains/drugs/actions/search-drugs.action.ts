import { Injectable } from '@nestjs/common';
import { RxNormService } from '@common/services/rxnorm/rxnorm.service';
import { DrugSearchResult } from '@common/types/rxnorm/approximate-term.types';

@Injectable()
export class SearchDrugsAction {
  constructor(private readonly rxNormService: RxNormService) {}

  execute(name: string): Promise<DrugSearchResult[]> {
    return this.rxNormService.searchDrugs(name);
  }
}
