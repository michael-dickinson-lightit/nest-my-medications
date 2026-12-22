import { Controller, Get, UseGuards } from '@nestjs/common';
import { User } from '@common/domains/users/domain/user.entity';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { BindModel } from '@api/decorators/bind-model.decorator';
import { JwtAuthGuard } from '@api/auth/strategies/jwt/jwt-auth.guard';
import { OwnsUserOrAdminGuard } from '@api/guards/owns-user-or-admin.guard';

@Controller('users')
export class GetUserByIdController {
  @UseGuards(JwtAuthGuard, OwnsUserOrAdminGuard)
  @Get(':id')
  handle(@BindModel(User) user: User): UserResponseDto {
    return new UserResponseDto(user);
  }
}
