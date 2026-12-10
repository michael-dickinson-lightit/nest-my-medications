import { Injectable } from '@nestjs/common';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { ListMedicationsDto } from '@common/domains/medications/dto/request/list-medications.dto';
import { PaginatedResult } from '@common/types/pagination.types';

@Injectable()
export class ListMyMedicationsAction {
  async execute(
    userId: number,
    dto: ListMedicationsDto,
  ): Promise<PaginatedResult<Medication>> {
    const [medications, total] = await Medication.findAndCount({
      where: { user_id: userId },
      order: { starts_on: 'DESC', id: 'DESC' },
      skip: (dto.page - 1) * dto.perPage,
      take: dto.perPage,
    });

    return {
      data: medications,
      meta: {
        lastPage: Math.max(1, Math.ceil(total / dto.perPage)),
        perPage: dto.perPage,
        total,
      },
    };
  }
}
