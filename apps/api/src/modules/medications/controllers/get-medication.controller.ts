import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '@api/auth/strategies/jwt/jwt-auth.guard';
import { BindModel } from '@api/decorators/bind-model.decorator';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';
import { EnsureMedicationOwnerAction } from '@common/domains/medications/actions/ensure-medication-owner.action';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { MedicationResponseDto } from '@common/domains/medications/dto/response/medication-response.dto';

@Controller('medications')
export class GetMedicationController {
  constructor(
    private readonly ensureMedicationOwnerAction: EnsureMedicationOwnerAction,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  handle(
    @Request() req: AuthenticatedRequest,
    @BindModel(Medication) medication: Medication,
  ): MedicationResponseDto {
    this.ensureMedicationOwnerAction.execute(req.user.id, medication);

    return new MedicationResponseDto(medication);
  }
}
