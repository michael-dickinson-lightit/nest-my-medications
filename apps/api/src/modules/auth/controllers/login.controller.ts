import { Controller, Post, Request, UseGuards } from '@nestjs/common';
import { LoginAction } from '@common/domains/auth/actions/login.action';
import { LoginResponseDto } from '@common/domains/auth/dto/response/login-response.dto';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';
import { LocalAuthGuard } from '@api/auth/strategies/local/local-auth.guard';

@Controller('auth')
export class LoginController {
  constructor(private readonly loginAction: LoginAction) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  handle(@Request() req: AuthenticatedRequest): LoginResponseDto {
    const result = this.loginAction.execute({
      name: req.user.name,
      email: req.user.email,
      sub: req.user.id,
    });

    return new LoginResponseDto(result.accessToken);
  }
}
