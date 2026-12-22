import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from '@api/guards/roles.guard';
import { Role } from '@common/domains/users/domain/role.enum';
import { ForbiddenException } from '@common/exceptions/http/forbidden.exception';

const contextFor = (role: Role): ExecutionContext =>
  ({
    getHandler: () => undefined,
    getClass: () => undefined,
    switchToHttp: () => ({ getRequest: () => ({ user: { role } }) }),
  }) as unknown as ExecutionContext;

const guardRequiring = (roles: Role[] | undefined) => {
  const reflector = { getAllAndOverride: () => roles } as unknown as Reflector;

  return new RolesGuard(reflector);
};

describe('RolesGuard', () => {
  it('should allow any role when the endpoint has no @Roles', () => {
    expect(
      guardRequiring(undefined).canActivate(contextFor(Role.Patient)),
    ).toBe(true);
  });

  it('should allow a role listed in @Roles', () => {
    expect(
      guardRequiring([Role.Admin]).canActivate(contextFor(Role.Admin)),
    ).toBe(true);
  });

  it('should answer 403 for a role not listed in @Roles', () => {
    expect(() =>
      guardRequiring([Role.Admin]).canActivate(contextFor(Role.Patient)),
    ).toThrow(ForbiddenException);
  });
});
