import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';
import { Role } from '@common/domains/users/domain/role.enum';
import { ModelNotFoundException } from '@common/exceptions/http/model-not-found.exception';

@Injectable()
export class OwnsUserOrAdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const isAdmin = request.user.role === Role.Admin;
    const isOwner = Number(request.params.id) === request.user.id;

    if (!isAdmin && !isOwner) {
      throw new ModelNotFoundException('User not found');
    }

    return true;
  }
}
