import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { ListMedicationsDto } from '@common/domains/medications/dto/request/list-medications.dto';

export class ListMedicationsRequest {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  perPage: number = 10;

  toDto(): ListMedicationsDto {
    return new ListMedicationsDto({ page: this.page, perPage: this.perPage });
  }
}
