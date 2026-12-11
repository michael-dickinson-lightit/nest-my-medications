import { ExecutionContext } from '@nestjs/common';
import { OwnsUserOrAdminGuard } from '@api/guards/owns-user-or-admin.guard';
import { Role } from '@common/domains/users/domain/role.enum';
import { ModelNotFoundException } from '@common/exceptions/http/model-not-found.exception';

const contextFor = (paramId: string, userId: number, role: Role) =>
  ({
    switchToHttp: () => ({
      getRequest: () => ({
        params: { id: paramId },
        user: { id: userId, role },
      }),
    }),
  }) as unknown as ExecutionContext;

describe('OwnsUserOrAdminGuard', () => {
  const guard = new OwnsUserOrAdminGuard();

  it('should allow a patient to read their own user', () => {
    expect(guard.canActivate(contextFor('1', 1, Role.Patient))).toBe(true);
  });

  it('should allow an admin to read any user', () => {
    expect(guard.canActivate(contextFor('2', 1, Role.Admin))).toBe(true);
  });

  it('should answer 404 when a patient reads another user', () => {
    expect(() => guard.canActivate(contextFor('2', 1, Role.Patient))).toThrow(
      ModelNotFoundException,
    );
  });
});
