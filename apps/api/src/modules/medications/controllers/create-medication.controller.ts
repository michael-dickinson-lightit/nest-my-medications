import { Body, Controller, Post, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@api/auth/strategies/jwt/jwt-auth.guard';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';
import { CreateMedicationRequest } from '@api/modules/medications/requests/create-medication.request';
import { CreateMedicationAction } from '@common/domains/medications/actions/create-medication.action';
import { MedicationResponseDto } from '@common/domains/medications/dto/response/medication-response.dto';

@Controller('medications')
export class CreateMedicationController {
  constructor(
    private readonly createMedicationAction: CreateMedicationAction,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async handle(
    @Request() req: AuthenticatedRequest,
    @Body() request: CreateMedicationRequest,
  ): Promise<MedicationResponseDto> {
    const medication = await this.createMedicationAction.execute(
      req.user.id,
      request.toDto(),
    );

    return new MedicationResponseDto(medication);
  }
}
