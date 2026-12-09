import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { JwtAuthGuard } from '@api/auth/strategies/jwt/jwt-auth.guard';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';

@Controller('users')
export class ListUserController {
  @UseGuards(JwtAuthGuard)
  @Get()
  handle(@Request() req: AuthenticatedRequest): UserResponseDto[] {
    return [new UserResponseDto(req.user)];
  }
}
