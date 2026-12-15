import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '@api/decorators/roles.decorator';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';
import { Role } from '@common/domains/users/domain/role.enum';
import { ForbiddenException } from '@common/exceptions/http/forbidden.exception';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.getAllAndOverride<Role[] | undefined>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!roles) {
      return true;
    }

    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    if (!roles.includes(request.user.role)) {
      throw new ForbiddenException('Your role cannot access this resource');
    }

    return true;
  }
}
