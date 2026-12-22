import {
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '@api/auth/strategies/jwt/jwt-auth.guard';
import { Roles } from '@api/decorators/roles.decorator';
import { RolesGuard } from '@api/guards/roles.guard';
import { Role } from '@common/domains/users/domain/role.enum';
import { BindModel } from '@api/decorators/bind-model.decorator';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';
import { DeleteMedicationAction } from '@common/domains/medications/actions/delete-medication.action';
import { Medication } from '@common/domains/medications/domain/medication.entity';

@Controller('medications')
export class DeleteMedicationController {
  constructor(
    private readonly deleteMedicationAction: DeleteMedicationAction,
  ) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.Patient)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async handle(
    @Request() req: AuthenticatedRequest,
    @BindModel(Medication) medication: Medication,
  ): Promise<void> {
    await this.deleteMedicationAction.execute(req.user.id, medication);
  }
}
