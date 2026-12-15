import { Test, TestingModule } from '@nestjs/testing';
import { ListUserController } from '@api/modules/users/controllers/list-user.controller';
import { ListUserAction } from '@common/domains/users/actions/list-user.action';
import { User } from '@common/domains/users/domain/user.entity';
import { UserResponseDto } from '@common/domains/users/dto/response/user-response.dto';

describe('ListUserController', () => {
  let controller: ListUserController;
  const execute = jest.fn();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ListUserController],
      providers: [{ provide: ListUserAction, useValue: { execute } }],
    }).compile();

    controller = module.get<ListUserController>(ListUserController);
  });

  it('should return every user without their password', async () => {
    execute.mockResolvedValue([
      Object.assign(new User(), {
        id: 1,
        name: 'user1',
        email: 'user1@example.com',
        password: 'hashed',
      }),
    ]);

    const result = await controller.handle();

    expect(result).toHaveLength(1);
    expect(result[0]).toBeInstanceOf(UserResponseDto);
    expect(result[0].id).toBe(1);
  });
});
