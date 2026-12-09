import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';
import { JwtAuthGuard } from '@api/auth/strategies/jwt/jwt-auth.guard';

@Controller('auth')
export class GetProfileController {
  @UseGuards(JwtAuthGuard)
  @Get('me')
  handle(@Request() req: AuthenticatedRequest): UserResponseDto {
    return new UserResponseDto(req.user);
  }
}
