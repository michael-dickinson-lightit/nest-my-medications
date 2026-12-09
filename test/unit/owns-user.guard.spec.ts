import { ExecutionContext } from '@nestjs/common';
import { OwnsUserGuard } from '@api/guards/owns-user.guard';
import { ModelNotFoundException } from '@common/exceptions/http/model-not-found.exception';

const contextFor = (paramId: string, userId: number): ExecutionContext =>
  ({
    switchToHttp: () => ({
      getRequest: () => ({ params: { id: paramId }, user: { id: userId } }),
    }),
  }) as unknown as ExecutionContext;

describe('OwnsUserGuard', () => {
  const guard = new OwnsUserGuard();

  it('should allow a user to access their own record', () => {
    expect(guard.canActivate(contextFor('1', 1))).toBe(true);
  });

  it("should answer 404 for another user's record", () => {
    expect(() => guard.canActivate(contextFor('2', 1))).toThrow(
      ModelNotFoundException,
    );
  });
});
