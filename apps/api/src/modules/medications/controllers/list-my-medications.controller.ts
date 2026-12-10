import { Controller, Get, Query, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@api/auth/strategies/jwt/jwt-auth.guard';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';
import { ListMedicationsRequest } from '@api/modules/medications/requests/list-medications.request';
import { ListMyMedicationsAction } from '@common/domains/medications/actions/list-my-medications.action';
import { MedicationResponseDto } from '@common/domains/medications/dto/response/medication-response.dto';
import { PaginatedResult } from '@common/types/pagination.types';

@Controller('me')
export class ListMyMedicationsController {
  constructor(
    private readonly listMyMedicationsAction: ListMyMedicationsAction,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('medications')
  async handle(
    @Request() req: AuthenticatedRequest,
    @Query() request: ListMedicationsRequest,
  ): Promise<PaginatedResult<MedicationResponseDto>> {
    const { data, meta } = await this.listMyMedicationsAction.execute(
      req.user.id,
      request.toDto(),
    );

    return {
      data: data.map((medication) => new MedicationResponseDto(medication)),
      meta,
    };
  }
}
