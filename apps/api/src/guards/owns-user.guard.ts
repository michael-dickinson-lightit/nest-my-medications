import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ModelNotFoundException } from '@common/exceptions/http/model-not-found.exception';
import { AuthenticatedRequest } from '@api/types/authenticated-request.type';

@Injectable()
export class OwnsUserGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    if (Number(request.params.id) !== request.user.id) {
      throw new ModelNotFoundException('User not found');
    }

    return true;
  }
}
