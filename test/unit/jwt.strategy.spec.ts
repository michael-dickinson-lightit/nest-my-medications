import { ConfigService } from '@nestjs/config';
import { JwtStrategy } from '@api/auth/strategies/jwt/jwt.strategy';
import { GetUserAction } from '@common/domains/users/actions/get-user.action';
import { User } from '@common/domains/users/domain/user.entity';
import { UnauthenticatedException } from '@common/exceptions/http/unauthenticated.exception';

describe('JwtStrategy', () => {
  const execute = jest.fn();
  const getUserAction = { execute } as unknown as GetUserAction;
  const configService = {
    get: () => ({ jwt: { secret: 'test-secret' } }),
  } as unknown as ConfigService;
  const strategy = new JwtStrategy(configService, getUserAction);

  afterEach(() => jest.clearAllMocks());

  it('should return the full user from the database', async () => {
    const user = Object.assign(new User(), {
      id: 1,
      name: 'user1',
      email: 'user1@example.com',
    });
    execute.mockResolvedValue(user);

    const result = await strategy.validate({ sub: 1, username: 'user1' });

    expect(execute).toHaveBeenCalledWith(1);
    expect(result).toBe(user);
  });

  it('should reject a token whose user no longer exists', async () => {
    execute.mockResolvedValue(null);

    await expect(
      strategy.validate({ sub: 999, username: 'ghost' }),
    ).rejects.toBeInstanceOf(UnauthenticatedException);
  });
});
